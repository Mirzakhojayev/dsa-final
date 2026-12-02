// Usage: npm run seed
// Inserts or updates every question (questions.js) and article (articles.js), matched by slug.
// Documents that are in the database but not in the files are left alone.
require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("../model/questionModel/questionModel");
const Article = require("../model/articleModel/articleModel");
const questions = require("./questions");
const starterCode = require("./starterCode");
const editorials = require("./editorials");
const articles = require("./articles");

const UPSERT = { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true };

const seedQuestions = async () => {
  console.log("Questions:");
  for (const q of questions) {
    if (!starterCode[q.slug]) console.warn(`  ! no starter code for ${q.slug}`);
    if (!editorials[q.slug]) console.warn(`  ! no editorial for ${q.slug}`);
    const { editorial = "", solution = "" } = editorials[q.slug] ?? {};
    const doc = {
      ...q,
      starterCode: starterCode[q.slug] ?? {},
      editorial,
      solution: { language: "Python", code: solution },
    };

    await Question.findOneAndUpdate({ slug: q.slug }, doc, UPSERT);
    console.log(`  ✓ ${q.order}. ${q.title}`);
  }
  console.log(`Seeded ${questions.length} questions.`);
};

const seedArticles = async () => {
  console.log("Articles:");
  for (const a of articles) {
    await Article.findOneAndUpdate({ slug: a.slug }, a, UPSERT);
    console.log(`  ✓ [${a.category}] ${a.title}`);
  }
  console.log(`Seeded ${articles.length} articles.`);
};

const run = async () => {
  if (!process.env.MONGO_URL) {
    throw new Error("MONGO_URL is not set. Copy .env.example to .env and fill it in.");
  }
  await mongoose.connect(process.env.MONGO_URL);
  await seedQuestions();
  await seedArticles();
};

run()
  .catch((err) => {
    console.error("Seeding failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
