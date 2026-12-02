// Mirrors server/src/model/articleModel/articleModel.js

// Returned by GET /api/articles
export type ArticleListItem = {
  _id: string;
  slug: string;
  title: string;
  category: string;
  order: number;
  excerpt: string;
};

// Returned by GET /api/articles/:slug
export type Article = Omit<ArticleListItem, "excerpt"> & {
  content: string; // RichText format
  createdAt: string;
  updatedAt: string;
  // Other articles in the same category.
  related: {slug: string; title: string}[];
};
