const express = require("express");
const {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} = require("../controllers/articleController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getArticles);
router.get("/:slug", getArticle);

router.post("/", protect, adminOnly, createArticle);
router.put("/:slug", protect, adminOnly, updateArticle);
router.delete("/:slug", protect, adminOnly, deleteArticle);

module.exports = router;
