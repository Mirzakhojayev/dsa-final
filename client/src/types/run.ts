// Mirrors server/src/services/evaluate.js

export type Verdict =
  | "Accepted"
  | "Wrong Answer"
  | "Time Limit Exceeded"
  | "Compilation Error"
  | "Runtime Error"
  | "Internal Error";

export type TestResult = {
  input: string;
  expectedOutput: string;
  stdout: string | null;
  stderr: string | null;
  verdict: Verdict;
  time: number | null; // seconds
  memory: number | null; // KB
};

// Returned by POST /api/run
export type RunResult = {
  status: Verdict;
  passed: number;
  total: number;
  compileOutput: string | null;
  results: TestResult[];
};
