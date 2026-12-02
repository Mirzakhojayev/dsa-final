const Article = require("../model/articleModel/articleModel");
const { toExcerpt } = require("../utils/excerpt");

// GET /api/articles
// All articles without their full content, sorted by `order`.
const getArticles = async (req, res) => {
  const articles = await Article.find({}, "slug title category order content").sort({ order: 1 }).lean();
  res.json(
    articles.map(({ content, ...a }) => ({
      ...a,
      excerpt: toExcerpt(content),
    }))
  );
};

// GET /api/articles/:slug
// One article, plus the other articles in the same category ("related").
const getArticle = async (req, res) => {
  const article = await Article.findOne({ slug: req.params.slug }).lean();
  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  const related = await Article.find(
    { category: article.category, _id: { $ne: article._id } },
    "slug title -_id"
  )
    .sort({ order: 1 })
    .lean();

  res.json({ ...article, related });
};

// POST /api/articles
const createArticle = async (req, res) => {
  const article = await Article.create(req.body);
  res.status(201).json(article);
};

// PUT /api/articles/:slug
const updateArticle = async (req, res) => {
  const article = await Article.findOneAndUpdate({ slug: req.params.slug }, req.body, {
    new: true,
    runValidators: true,
  });
  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }
  res.json(article);
};

// DELETE /api/articles/:slug
const deleteArticle = async (req, res) => {
  const article = await Article.findOneAndDelete({ slug: req.params.slug });
  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }
  res.status(204).end();
};

module.exports = { getArticles, getArticle, createArticle, updateArticle, deleteArticle };
