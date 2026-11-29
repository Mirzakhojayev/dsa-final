export const DEFAULT_REDIRECT = "/problemset";

// Only allow same-site paths like "/problem/two-sum", never "//evil.com" or
// "https://evil.com", so ?next= can't be used to send users to another site.
export const safeRedirect = (next: string | null | undefined) =>
  next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\")
    ? next
    : DEFAULT_REDIRECT;
