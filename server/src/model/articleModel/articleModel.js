const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    // Articles are grouped by category on /read.
    category: {
      type: String,
      required: true,
      trim: true,
    },
    // Same format as question descriptions: paragraphs separated by a blank line,
    // "## " headings, "- " bullet lines, `inline code`.
    content: {
      type: String,
      required: true,
    },
    // Display order (categories appear in the order of their first article).
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Article", articleSchema);
