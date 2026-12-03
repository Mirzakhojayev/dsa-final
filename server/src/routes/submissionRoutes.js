const express = require("express");
const {
  getMySubmissions,
  getSubmission,
  getMyStats,
} = require("../controllers/submissionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// "/me" routes must come before "/:id".
router.get("/me", protect, getMySubmissions);
router.get("/me/stats", protect, getMyStats);
router.get("/:id", protect, getSubmission);

module.exports = router;
