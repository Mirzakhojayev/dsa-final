const express = require("express");
const { getMySubmissions, getSubmission } = require("../controllers/submissionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// "/me" must come before "/:id".
router.get("/me", protect, getMySubmissions);
router.get("/:id", protect, getSubmission);

module.exports = router;
