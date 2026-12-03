const Submission = require("../model/submissionModel/submissionModel");
const Question = require("../model/questionModel/questionModel");

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;
const OBJECT_ID = /^[a-f\d]{24}$/i;
const QUESTION_FIELDS = "slug title difficulty order";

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

module.exports = { getMySubmissions, getSubmission };
