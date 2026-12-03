const Submission = require("../model/submissionModel/submissionModel");
const Question = require("../model/questionModel/questionModel");
const { VERDICT } = require("../services/evaluate");

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;
const OBJECT_ID = /^[a-f\d]{24}$/i;
const QUESTION_FIELDS = "slug title difficulty order";
const DIFFICULTIES = ["Easy", "Medium", "Hard"];

// GET /api/submissions/me?question=<slug>&limit=20&before=<submissionId>  (requires login)
// The user's submissions, newest first, without their code.
// "Load more": pass the previous response's `nextCursor` as `before`.
const getMySubmissions = async (req, res) => {
  const { question: slug, before } = req.query;
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || DEFAULT_LIMIT, 1), MAX_LIMIT);

  const filter = { user: req.user._id };

  if (slug !== undefined) {
    if (typeof slug !== "string" || !slug) {
      return res.status(400).json({ message: "question must be a problem slug" });
    }
    const question = await Question.findOne({ slug }, "_id").lean();
    if (!question) return res.status(404).json({ message: "Question not found" });
    filter.question = question._id;
  }

  if (before !== undefined) {
    if (typeof before !== "string" || !OBJECT_ID.test(before)) {
      return res.status(400).json({ message: "before must be a submission id" });
    }
    filter._id = { $lt: before };
  }

  // One extra row tells us whether there is another page.
  const rows = await Submission.find(filter, "-code -user -updatedAt -__v")
    .sort({ _id: -1 })
    .limit(limit + 1)
    .populate("question", QUESTION_FIELDS)
    .lean();

  const submissions = rows.slice(0, limit);
  res.json({
    submissions,
    nextCursor: rows.length > limit ? submissions[submissions.length - 1]._id : null,
  });
};

// GET /api/submissions/:id  (requires login)
// One submission with its code. Only its owner can see it; anyone else gets 404.
const getSubmission = async (req, res) => {
  const { id } = req.params;
  if (!OBJECT_ID.test(id)) return res.status(404).json({ message: "Submission not found" });

  const submission = await Submission.findOne({ _id: id, user: req.user._id }, "-user -updatedAt -__v")
    .populate("question", QUESTION_FIELDS)
    .lean();
  if (!submission) return res.status(404).json({ message: "Submission not found" });

  res.json(submission);
};

// { all, Easy, Medium, Hard } from a list of items that have a difficulty.
const byDifficulty = (items, countOf = () => 1) => {
  const result = { all: 0 };
  for (const d of DIFFICULTIES) result[d] = 0;
  for (const item of items) {
    const n = countOf(item);
    result.all += n;
    if (item.difficulty in result) result[item.difficulty] += n;
  }
  return result;
};

// GET /api/submissions/me/stats  (requires login)
// Solved problems (overall and by difficulty), submission counts and acceptance rate.
const getMyStats = async (req, res) => {
  const [totals, solvedQuestions, [counts]] = await Promise.all([
    Question.aggregate([{ $group: { _id: "$difficulty", count: { $sum: 1 } } }]),
    // Only problems that still exist count as solved.
    Question.find({ _id: { $in: req.user.solvedQuestions } }, QUESTION_FIELDS)
      .sort({ order: 1 })
      .lean(),
    Submission.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          count: { $sum: 1 },
          accepted: { $sum: { $cond: [{ $eq: ["$status", VERDICT.ACCEPTED] }, 1, 0] } },
        },
      },
    ]),
  ]);

  const count = counts?.count ?? 0;
  const accepted = counts?.accepted ?? 0;

  res.json({
    solved: byDifficulty(solvedQuestions),
    total: byDifficulty(
      totals.map((t) => ({ difficulty: t._id, count: t.count })),
      (t) => t.count
    ),
    submissions: {
      count,
      accepted,
      // Percent of submissions that were Accepted, one decimal; null before the first submit.
      acceptanceRate: count ? Math.round((accepted / count) * 1000) / 10 : null,
    },
    solvedQuestions,
  });
};

module.exports = { getMySubmissions, getSubmission, getMyStats };
