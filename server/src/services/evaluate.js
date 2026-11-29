// Runs user code against test cases and decides a verdict for each one.
const { runBatch } = require("./judge0");
const { LANGUAGE_IDS } = require("../config/languages");

const VERDICT = {
  ACCEPTED: "Accepted",
  WRONG_ANSWER: "Wrong Answer",
  TIME_LIMIT: "Time Limit Exceeded",
  COMPILATION_ERROR: "Compilation Error",
  RUNTIME_ERROR: "Runtime Error",
  INTERNAL_ERROR: "Internal Error",
};

// Compare as JSON when possible, so "[0, 1]" equals "[0,1]".
// Otherwise compare text, ignoring trailing whitespace on each line.
const normalize = (text) => {
  const trimmed = (text ?? "").trim();
  try {
    return JSON.stringify(JSON.parse(trimmed));
  } catch {
    return trimmed.replace(/[ \t]+$/gm, "");
  }
};

const outputsMatch = (actual, expected) => normalize(actual) === normalize(expected);

// Judge0 status ids: https://ce.judge0.com/#statuses-and-languages-status-get
const toVerdict = (raw, expectedOutput) => {
  switch (raw.statusId) {
    case 3: // Accepted (= ran without errors; we check the output ourselves)
      return outputsMatch(raw.stdout, expectedOutput) ? VERDICT.ACCEPTED : VERDICT.WRONG_ANSWER;
    case 5:
      return VERDICT.TIME_LIMIT;
    case 6:
      return VERDICT.COMPILATION_ERROR;
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
      return VERDICT.RUNTIME_ERROR;
    default:
      return VERDICT.INTERNAL_ERROR;
  }
};

/**
 * @returns {{ status, passed, total, compileOutput, results: Array }}
 *   status is "Accepted" when every case passed, otherwise the first failing verdict.
 */
const evaluate = async ({ language, code, testCases }) => {
  const raw = await runBatch({
    languageId: LANGUAGE_IDS[language],
    sourceCode: code,
    stdins: testCases.map((tc) => tc.input),
  });

  const results = testCases.map((tc, i) => ({
    input: tc.input,
    expectedOutput: tc.output,
    stdout: raw[i].stdout,
    // Runtime errors sometimes only have Judge0's message (e.g. a signal).
    stderr: raw[i].stderr || (raw[i].statusId >= 7 ? raw[i].message : null),
    verdict: toVerdict(raw[i], tc.output),
    time: raw[i].time,
    memory: raw[i].memory,
  }));

  const failed = results.find((r) => r.verdict !== VERDICT.ACCEPTED);
  const compileOutput =
    failed?.verdict === VERDICT.COMPILATION_ERROR
      ? raw[results.indexOf(failed)].compileOutput
      : null;

  return {
    status: failed ? failed.verdict : VERDICT.ACCEPTED,
    passed: results.filter((r) => r.verdict === VERDICT.ACCEPTED).length,
    total: results.length,
    compileOutput,
    results,
  };
};

module.exports = { evaluate, VERDICT };
