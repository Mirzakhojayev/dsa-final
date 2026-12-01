// Mirrors server/src/model/questionModel/questionModel.js
import type { Language } from "@/store/useLanguageStore";

export type Difficulty = "Easy" | "Medium" | "Hard";

export type Example = {
  input: string;
  output: string;
  explanation?: string;
};

export type TestCase = {
  input: string;
  output: string;
  hidden: boolean;
};

// Returned by GET /api/questions
export type QuestionSummary = {
  _id: string;
  slug: string;
  order: number;
  title: string;
  difficulty: Difficulty;
  category: string;
  createdAt: string;
};

// Returned by GET /api/questions (adds a short plain-text excerpt)
export type QuestionListItem = QuestionSummary & {
  excerpt: string;
};

// Returned by GET /api/questions/:slug (visible test cases only)
export type Question = QuestionSummary & {
  description: string;
  examples: Example[];
  constraints: string[];
  testCases: TestCase[];
  // Empty string or missing = no starter code for that language.
  starterCode?: Partial<Record<Language, string>>;
  // Editorial tab. Empty = not written yet. Format: see client RichText.
  editorial?: string;
  // Solution tab. Empty code = not written yet.
  solution?: {language: string; code: string};
  // Neighbours by order, for the Prev/Next buttons (null at either end).
  prev: QuestionLink | null;
  next: QuestionLink | null;
};

export type QuestionLink = {
  slug: string;
  title: string;
  order: number;
};
