const express = require("express");
const { getMyUsage } = require("../controllers/usageController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getMyUsage);

module.exports = router;
