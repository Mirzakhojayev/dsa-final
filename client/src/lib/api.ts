import type { Question, QuestionListItem } from "@/types/question";
import type { Article, ArticleListItem } from "@/types/article";
import type { AuthResponse, User } from "@/types/user";
import type { RunResult, SubmitResult } from "@/types/run";
import type { Usage } from "@/types/usage";
import type { Submission, SubmissionPage, UserStats } from "@/types/submission";
import type { Language } from "@/store/useLanguageStore";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4002";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    // The parsed error body, if any (e.g. limit details on a 429).
    public data: unknown = null
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = RequestInit & {
  // Sent as "Authorization: Bearer <token>" when given.
  token?: string | null;
};

async function request<T>(
  path: string,
  { token, headers, ...init }: RequestOptions = {}
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
    });
  } catch (err) {
    // Let callers ignore requests they cancelled themselves.
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    // Network failure: server down, wrong URL, CORS, etc.
    throw new ApiError("Serverga ulanib bo'lmadi", 0);
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(body?.message ?? res.statusText, res.status, body);
  }

  return res.status === 204 ? (undefined as T) : res.json();
}

// ---------- Questions ----------

export type GetQuestionsOptions = {
  sort?: "order" | "newest";
  limit?: number;
};

export const getQuestions = (
  { sort, limit }: GetQuestionsOptions = {},
  init?: RequestOptions
) => {
  const params = new URLSearchParams();
  if (sort) params.set("sort", sort);
  if (limit) params.set("limit", String(limit));
  const query = params.toString() ? `?${params}` : "";
  return request<QuestionListItem[]>(`/api/questions${query}`, init);
};

export const getQuestion = (slug: string, init?: RequestOptions) =>
  request<Question>(`/api/questions/${encodeURIComponent(slug)}`, init);

// ---------- Articles ----------

export const getArticles = (init?: RequestOptions) =>
  request<ArticleListItem[]>("/api/articles", init);

export const getArticle = (slug: string, init?: RequestOptions) =>
  request<Article>(`/api/articles/${encodeURIComponent(slug)}`, init);

// ---------- Auth ----------

export type RegisterInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export const register = (input: RegisterInput) =>
  request<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });

export const login = (input: LoginInput) =>
  request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });

export const getMe = (token: string) =>
  request<User>("/api/auth/me", { token });

// ---------- Code runner ----------

export type RunInput = {
  slug: string;
  language: Language;
  code: string;
};

// Runs code against the problem's visible test cases. Requires login.
export const runCode = (input: RunInput, token: string) =>
  request<RunResult>("/api/run", {
    method: "POST",
    body: JSON.stringify(input),
    token,
  });

// Runs code against all test cases (including hidden) and saves a submission. Requires login.
export const submitCode = (input: RunInput, token: string) =>
  request<SubmitResult>("/api/submit", {
    method: "POST",
    body: JSON.stringify(input),
    token,
  });

// How many Runs and Submits the user has left this minute and today. Requires login.
export const getUsage = (token: string, init?: RequestOptions) =>
  request<Usage>("/api/usage", { ...init, token });

// ---------- Submissions (own only, require login) ----------

export type GetSubmissionsOptions = {
  question?: string; // problem slug: only that problem's submissions
  limit?: number;
  before?: string | null; // nextCursor of the previous page
};

export const getMySubmissions = (
  { question, limit, before }: GetSubmissionsOptions,
  token: string,
  init?: RequestOptions
) => {
  const params = new URLSearchParams();
  if (question) params.set("question", question);
  if (limit) params.set("limit", String(limit));
  if (before) params.set("before", before);
  const query = params.toString() ? `?${params}` : "";
  return request<SubmissionPage>(`/api/submissions/me${query}`, { ...init, token });
};

export const getSubmission = (id: string, token: string, init?: RequestOptions) =>
  request<Submission>(`/api/submissions/${encodeURIComponent(id)}`, { ...init, token });

export const getMyStats = (token: string, init?: RequestOptions) =>
  request<UserStats>("/api/submissions/me/stats", { ...init, token });
