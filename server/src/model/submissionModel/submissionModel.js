const mongoose = require("mongoose");
const { LANGUAGE_IDS } = require("../../config/languages");
const { VERDICT } = require("../../services/evaluate");

const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    language: {
      type: String,
      required: true,
      enum: Object.keys(LANGUAGE_IDS),
    },
    code: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: Object.values(VERDICT),
    },
    passed: { type: Number, required: true },
    total: { type: Number, required: true },
    // Slowest test case, in seconds / KB. Null if the code never ran (e.g. compile error).
    time: { type: Number, default: null },
    memory: { type: Number, default: null },
  },
  { timestamps: true }
);

// "My submissions for this problem, newest first".
submissionSchema.index({ user: 1, question: 1, createdAt: -1 });
// "All my submissions, newest first" (profile page; paged by _id).
submissionSchema.index({ user: 1, _id: -1 });

module.exports = mongoose.model("Submission", submissionSchema);
