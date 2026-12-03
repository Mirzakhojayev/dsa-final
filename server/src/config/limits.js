// How many Runs and Submits one user may make, per minute and per day.
// Override in .env; admins are not limited.
const readLimit = (name, fallback) => {
  const value = Number.parseInt(process.env[name], 10);
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

const LIMITS = {
  run: {
    minute: readLimit("RUN_LIMIT_PER_MINUTE", 10),
    day: readLimit("RUN_LIMIT_PER_DAY", 50),
  },
  submit: {
    minute: readLimit("SUBMIT_LIMIT_PER_MINUTE", 5),
    day: readLimit("SUBMIT_LIMIT_PER_DAY", 20),
  },
};

// Days start at midnight Uzbekistan time (UTC+5, no daylight saving).
const DAY_OFFSET_MS = 5 * 60 * 60 * 1000;

module.exports = { LIMITS, DAY_OFFSET_MS };
