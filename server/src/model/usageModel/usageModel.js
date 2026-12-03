const mongoose = require("mongoose");

// One counter per (user, action, window, bucket).
// A bucket is one minute or one day; see services/usage.js.
// MongoDB deletes a counter by itself once `expiresAt` has passed (TTL index).
const usageSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  action: {
    type: String,
    enum: ["run", "submit"],
    required: true,
  },
  window: {
    type: String,
    enum: ["minute", "day"],
    required: true,
  },
  bucket: {
    type: Number,
    required: true,
  },
  count: {
    type: Number,
    default: 0,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
});

usageSchema.index({ user: 1, action: 1, window: 1, bucket: 1 }, { unique: true });
usageSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("Usage", usageSchema);
