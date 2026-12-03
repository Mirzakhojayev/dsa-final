const express = require("express");
const { runCode } = require("../controllers/runController");
const { protect } = require("../middleware/authMiddleware");
const { limitUsage } = require("../middleware/rateLimit");

const router = express.Router();

// Login required and limited per user: every run uses the Judge0 quota.
router.post("/", protect, limitUsage("run"), runCode);

module.exports = router;
