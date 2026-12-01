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

// Hidden test cases only report their verdict, never input/output.
export type SubmitTestResult =
  | ({hidden: false} & TestResult)
  | {hidden: true; verdict: Verdict; time: number | null; memory: number | null};

// Returned by POST /api/submit
export type SubmitResult = {
  submissionId: string;
  questionId: string;
  solved: boolean; // true when every test case passed
  status: Verdict;
  passed: number;
  total: number;
  compileOutput: string | null;
  time: number | null; // slowest test case, seconds
  memory: number | null; // highest memory use, KB
  results: SubmitTestResult[];
};
