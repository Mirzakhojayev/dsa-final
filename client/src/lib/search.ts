import type { QuestionSummary } from "@/types/question";

// Matches a problem by number ("7" or "7."), title or category, ignoring case.
export const matchesQuery = (question: QuestionSummary, query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (/^\d+\.?$/.test(q)) return question.order === parseInt(q, 10);
  return (
    question.title.toLowerCase().includes(q) ||
    question.category.toLowerCase().includes(q)
  );
};
