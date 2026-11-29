const express = require("express");
const { runCode } = require("../controllers/runController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Login required: every run uses the Judge0 quota.
router.post("/", protect, runCode);

module.exports = router;
