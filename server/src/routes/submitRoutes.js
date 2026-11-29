const express = require("express");
const { submitCode } = require("../controllers/submitController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, submitCode);

module.exports = router;
