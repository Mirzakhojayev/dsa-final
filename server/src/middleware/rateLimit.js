const { consume, refund } = require("../services/usage");

// Use after protect. Counts one "run" or "submit" for req.user and answers 429 once
// the per-minute or per-day limit is reached. Admins are not limited.
// If the request then fails (4xx/5xx: bad input, Judge0 down...), the use is given back.
const limitUsage = (action) => async (req, res, next) => {
  if (req.user.role === "admin") return next();

  const userId = req.user._id;
  const result = await consume(userId, action);

  if (!result.ok) {
    const retryAfter = Math.max(1, Math.ceil((result.resetAt.getTime() - Date.now()) / 1000));
    res.set("Retry-After", String(retryAfter));
    return res.status(429).json({
      message: `Limit reached: ${result.limit} ${action}s per ${result.window}. Try again in ${retryAfter}s.`,
      limit: {
        action,
        window: result.window,
        limit: result.limit,
        resetAt: result.resetAt,
      },
      retryAfter,
    });
  }

  res.on("finish", () => {
    if (res.statusCode >= 400) {
      refund(userId, action, result.slots).catch((err) =>
        console.error("Failed to refund usage:", err.message)
      );
    }
  });
  next();
};

module.exports = { limitUsage };
