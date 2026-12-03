const express = require("express");
const { submitCode } = require("../controllers/submitController");
const { protect } = require("../middleware/authMiddleware");
const { limitUsage } = require("../middleware/rateLimit");

const router = express.Router();

router.post("/", protect, limitUsage("submit"), submitCode);

module.exports = router;
