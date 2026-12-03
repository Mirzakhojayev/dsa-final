// Mirrors server/src/controllers/submissionController.js
import type { Language } from "@/store/useLanguageStore";
import type { Difficulty } from "./question";
import type { Verdict } from "./run";

export type SubmissionQuestion = {
  _id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  order: number;
};

// One row of GET /api/submissions/me (no code)
export type SubmissionListItem = {
  _id: string;
  question: SubmissionQuestion | null; // null if the problem was deleted
  language: Language;
  status: Verdict;
  passed: number;
  total: number;
  time: number | null; // slowest test case, seconds
  memory: number | null; // highest memory use, KB
  createdAt: string;
};

// GET /api/submissions/me
export type SubmissionPage = {
  submissions: SubmissionListItem[];
  nextCursor: string | null; // pass as `before` to load more
};

// GET /api/submissions/:id
export type Submission = SubmissionListItem & {
  code: string;
};

export type DifficultyCounts = Record<Difficulty | "all", number>;

// GET /api/submissions/me/stats
export type UserStats = {
  solved: DifficultyCounts;
  total: DifficultyCounts;
  submissions: {
    count: number;
    accepted: number;
    acceptanceRate: number | null; // percent, null before the first submit
  };
  solvedQuestions: SubmissionQuestion[];
};
