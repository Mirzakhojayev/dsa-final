const Question = require("../model/questionModel/questionModel");
const { evaluate } = require("../services/evaluate");
const { LANGUAGE_IDS } = require("../config/languages");

const MAX_CODE_LENGTH = 64 * 1024;

// Shared by /api/run and (later) /api/submit. Returns an error message or null.
const validateCodeRequest = ({ slug, language, code }) => {
  if (typeof slug !== "string" || !slug) return "slug is required";
  if (!Object.hasOwn(LANGUAGE_IDS, language)) {
    return `language must be one of: ${Object.keys(LANGUAGE_IDS).join(", ")}`;
  }
  if (typeof code !== "string" || !code.trim()) return "code is required";
  if (code.length > MAX_CODE_LENGTH) return "code is too long";
  return null;
};

// POST /api/run  { slug, language, code }
// Runs the code against the problem's visible test cases only.
const runCode = async (req, res) => {
  const body = req.body ?? {};
  const error = validateCodeRequest(body);
  if (error) return res.status(400).json({ message: error });

  const question = await Question.findOne({ slug: body.slug }, "testCases").lean();
  if (!question) return res.status(404).json({ message: "Question not found" });

  const testCases = question.testCases.filter((tc) => !tc.hidden);
  if (testCases.length === 0) {
    return res.status(400).json({ message: "This question has no visible test cases" });
  }

  const result = await evaluate({ language: body.language, code: body.code, testCases });
  res.json(result);
};

module.exports = { runCode, validateCodeRequest };
