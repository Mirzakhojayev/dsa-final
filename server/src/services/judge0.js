// Thin client for the Judge0 API (https://ce.judge0.com).
// Works with RapidAPI (set JUDGE0_API_KEY) or a self-hosted Judge0 (leave the key empty).

const JUDGE0_URL = (process.env.JUDGE0_URL || "https://judge0-ce.p.rapidapi.com").replace(/\/$/, "");
const POLL_INTERVAL_MS = 1000;
const MAX_WAIT_MS = 30000;
const REQUEST_TIMEOUT_MS = 10000;

// Judge0 status ids: 1 In Queue, 2 Processing, 3+ finished.
const STATUS_PROCESSING = 2;

class Judge0Error extends Error {
  constructor(message, statusCode = 502) {
    super(message);
    this.name = "Judge0Error";
    this.statusCode = statusCode;
  }
}

const toBase64 = (text) => Buffer.from(text ?? "", "utf8").toString("base64");
const fromBase64 = (text) => (text == null ? null : Buffer.from(text, "base64").toString("utf8"));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const headers = () => {
  const h = { "Content-Type": "application/json" };
  if (process.env.JUDGE0_API_KEY) {
    h["x-rapidapi-key"] = process.env.JUDGE0_API_KEY;
    h["x-rapidapi-host"] = process.env.JUDGE0_API_HOST || new URL(JUDGE0_URL).host;
  }
  return h;
};

const judge0Fetch = async (path, init = {}) => {
  if (JUDGE0_URL.includes("rapidapi.com") && !process.env.JUDGE0_API_KEY) {
    throw new Judge0Error("Code runner is not configured (JUDGE0_API_KEY is missing)", 503);
  }

  let res;
  try {
    res = await fetch(`${JUDGE0_URL}${path}`, {
      ...init,
      headers: headers(),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    throw new Judge0Error(`Code runner is unreachable: ${err.message}`);
  }

  if (res.status === 429) {
    throw new Judge0Error("Code runner quota exceeded, try again later", 429);
  }
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Judge0Error(`Code runner error (${res.status}): ${body.slice(0, 200)}`);
  }
  return res.json();
};

const RESULT_FIELDS = "token,status,stdout,stderr,compile_output,message,time,memory";

/**
 * Runs the same program once per stdin and waits for all runs to finish.
 * Returns one raw result per stdin, in the same order:
 *   { statusId, statusDescription, stdout, stderr, compileOutput, message, time, memory }
 */
const runBatch = async ({ languageId, sourceCode, stdins }) => {
  const created = await judge0Fetch("/submissions/batch?base64_encoded=true", {
    method: "POST",
    body: JSON.stringify({
      submissions: stdins.map((stdin) => ({
        language_id: languageId,
        source_code: toBase64(sourceCode),
        stdin: toBase64(stdin),
      })),
    }),
  });

  const tokens = created.map((item) => {
    if (!item.token) {
      throw new Judge0Error(`Code runner rejected the submission: ${JSON.stringify(item)}`, 400);
    }
    return item.token;
  });

  const deadline = Date.now() + MAX_WAIT_MS;
  while (true) {
    await sleep(POLL_INTERVAL_MS);

    const { submissions } = await judge0Fetch(
      `/submissions/batch?tokens=${tokens.join(",")}&base64_encoded=true&fields=${RESULT_FIELDS}`
    );

    const done = submissions.every((s) => s && s.status && s.status.id > STATUS_PROCESSING);
    if (done) {
      return submissions.map((s) => ({
        statusId: s.status.id,
        statusDescription: s.status.description,
        stdout: fromBase64(s.stdout),
        stderr: fromBase64(s.stderr),
        compileOutput: fromBase64(s.compile_output),
        message: fromBase64(s.message),
        time: s.time != null ? Number(s.time) : null,
        memory: s.memory ?? null,
      }));
    }

    if (Date.now() > deadline) {
      throw new Judge0Error("Code runner took too long to respond", 504);
    }
  }
};

module.exports = { runBatch, Judge0Error };
