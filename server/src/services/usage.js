const Usage = require("../model/usageModel/usageModel");
const { LIMITS, DAY_OFFSET_MS } = require("../config/limits");

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const WINDOWS = ["minute", "day"];

// Counters are kept a little past their window so the TTL cleanup never races a live one.
const KEEP_AFTER_RESET_MS = { minute: MINUTE_MS, day: 60 * MINUTE_MS };

// The bucket `now` falls into, and when that bucket ends.
const bucketFor = (window, now) => {
  if (window === "minute") {
    const bucket = Math.floor(now / MINUTE_MS);
    return { bucket, resetAt: (bucket + 1) * MINUTE_MS };
  }
  const bucket = Math.floor((now + DAY_OFFSET_MS) / DAY_MS);
  return { bucket, resetAt: (bucket + 1) * DAY_MS - DAY_OFFSET_MS };
};

const slotsFor = (action, now) =>
  WINDOWS.map((window) => ({
    window,
    limit: LIMITS[action][window],
    ...bucketFor(window, now),
  }));

const keyOf = (userId, action, slot) => ({
  user: userId,
  action,
  window: slot.window,
  bucket: slot.bucket,
});

const increment = (userId, action, slot) =>
  Usage.findOneAndUpdate(
    keyOf(userId, action, slot),
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date(slot.resetAt + KEEP_AFTER_RESET_MS[slot.window]) },
    },
    { upsert: true, new: true, lean: true }
  );

const incrementWithRetry = async (userId, action, slot) => {
  try {
    return await increment(userId, action, slot);
  } catch (err) {
    // Two requests created the same counter at once; the loser retries and finds it.
    if (err.code === 11000) return increment(userId, action, slot);
    throw err;
  }
};

// Gives back one use in every slot (e.g. the request failed before reaching Judge0).
const refund = (userId, action, slots) =>
  Promise.all(
    slots.map((slot) =>
      Usage.updateOne({ ...keyOf(userId, action, slot), count: { $gt: 0 } }, { $inc: { count: -1 } })
    )
  );

// Counts one Run or Submit. If any window goes over its limit, the use is given back and
// { ok: false, window, limit, resetAt } says which limit was hit and when it resets.
const consume = async (userId, action) => {
  const slots = slotsFor(action, Date.now());
  const docs = await Promise.all(slots.map((slot) => incrementWithRetry(userId, action, slot)));

  const over = slots.filter((slot, i) => docs[i].count > slot.limit);
  if (over.length > 0) {
    await refund(userId, action, slots);
    // If both are over, report the one that resets last: waiting for the other won't help.
    const hit = over.reduce((a, b) => (b.resetAt > a.resetAt ? b : a));
    return { ok: false, window: hit.window, limit: hit.limit, resetAt: new Date(hit.resetAt) };
  }
  return { ok: true, slots };
};

// { run: { minute: { limit, used, remaining, resetAt }, day: {...} }, submit: {...} }
const getUsage = async (userId) => {
  const now = Date.now();
  const all = Object.keys(LIMITS).flatMap((action) =>
    slotsFor(action, now).map((slot) => ({ action, slot }))
  );

  const docs = await Usage.find(
    { $or: all.map(({ action, slot }) => keyOf(userId, action, slot)) },
    "action window bucket count"
  ).lean();

  const usage = {};
  for (const { action, slot } of all) {
    const doc = docs.find(
      (d) => d.action === action && d.window === slot.window && d.bucket === slot.bucket
    );
    const used = Math.min(doc?.count ?? 0, slot.limit);
    usage[action] ??= {};
    usage[action][slot.window] = {
      limit: slot.limit,
      used,
      remaining: slot.limit - used,
      resetAt: new Date(slot.resetAt),
    };
  }
  return usage;
};

module.exports = { consume, refund, getUsage };
