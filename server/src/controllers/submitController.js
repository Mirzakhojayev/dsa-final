const Question = require("../model/questionModel/questionModel");
const Submission = require("../model/submissionModel/submissionModel");
const User = require("../model/userModel/userModel");
const { evaluate, VERDICT } = require("../services/evaluate");
const { validateCodeRequest } = require("./runController");

const maxOf = (values) => {
  const nums = values.filter((v) => typeof v === "number");
  return nums.length ? Math.max(...nums) : null;
};

// POST /api/submit  { slug, language, code }  (requires login)
// Runs the code against ALL test cases (including hidden ones) and saves a Submission.
const submitCode = async (req, res) => {
  const body = req.body ?? {};
  const error = validateCodeRequest(body);
  if (error) return res.status(400).json({ message: error });

  const question = await Question.findOne({ slug: body.slug }, "_id testCases").lean();
  if (!question) return res.status(404).json({ message: "Question not found" });

  const evaluation = await evaluate({
    language: body.language,
    code: body.code,
    testCases: question.testCases,
  });

  const time = maxOf(evaluation.results.map((r) => r.time));
  const memory = maxOf(evaluation.results.map((r) => r.memory));

  const submission = await Submission.create({
    user: req.user._id,
    question: question._id,
    language: body.language,
    code: body.code,
    status: evaluation.status,
    passed: evaluation.passed,
    total: evaluation.total,
    time,
    memory,
  });

  // Accepted: mark the question as solved ($addToSet keeps it unique).
  const accepted = evaluation.status === VERDICT.ACCEPTED;
  if (accepted) {
    await User.updateOne(
      { _id: req.user._id },
      { $addToSet: { solvedQuestions: question._id } }
    );
  }

  // Hidden test cases: only report the verdict, never the input/output,
  // so users can't read them by submitting code that prints its input.
  const results = evaluation.results.map((r, i) =>
    question.testCases[i].hidden
      ? { hidden: true, verdict: r.verdict, time: r.time, memory: r.memory }
      : { hidden: false, ...r }
  );

  res.status(201).json({
    submissionId: submission._id,
    questionId: question._id,
    solved: accepted,
    status: evaluation.status,
    passed: evaluation.passed,
    total: evaluation.total,
    compileOutput: evaluation.compileOutput,
    time,
    memory,
    results,
  });
};

module.exports = { submitCode };
