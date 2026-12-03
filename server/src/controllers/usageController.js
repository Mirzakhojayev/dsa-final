const { getUsage } = require("../services/usage");

// GET /api/usage  (requires login)
// How many Runs and Submits the user has left this minute and today.
// Admins are not limited: `exempt` is true and their counters stay at 0.
const getMyUsage = async (req, res) => {
  const usage = await getUsage(req.user._id);
  res.json({ exempt: req.user.role === "admin", ...usage });
};

module.exports = { getMyUsage };
