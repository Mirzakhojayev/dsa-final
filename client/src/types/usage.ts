export type UsageAction = "run" | "submit";
export type UsageWindow = "minute" | "day";

export type UsageCounter = {
  limit: number;
  used: number;
  remaining: number;
  resetAt: string; // ISO date
};

// GET /api/usage
export type Usage = {
  exempt: boolean; // admins are not limited
} & Record<UsageAction, Record<UsageWindow, UsageCounter>>;

// Body of a 429 response from /api/run or /api/submit.
export type RateLimitError = {
  message: string;
  limit: {
    action: UsageAction;
    window: UsageWindow;
    limit: number;
    resetAt: string; // ISO date
  };
  retryAfter: number; // seconds
};

export const isRateLimitError = (data: unknown): data is RateLimitError =>
  typeof data === "object" &&
  data !== null &&
  "limit" in data &&
  "retryAfter" in data;
