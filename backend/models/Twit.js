const mongoose = require("mongoose");

const twitSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: ["offer", "request"],
      required: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    resourceCategory: {
      type: String,
      enum: ["Space", "Equipment", "Expertise", "Funding", "Volunteers", "Other"],
      required: true,
    },
    sdgTags: [
      {
        type: String,
        enum: [
          "SDG1", "SDG2", "SDG3", "SDG4", "SDG5", "SDG6", "SDG7", "SDG8",
          "SDG9", "SDG10", "SDG11", "SDG12", "SDG13", "SDG14", "SDG15",
          "SDG16", "SDG17",
        ],
      },
    ],
    location: { type: String, default: "" },
    availability: {
      from: { type: Date },
      to: { type: Date },
    },
    status: {
      type: String,
      enum: ["open", "matched", "closed"],
      default: "open",
    },
    matchedWith: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    comments: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Twit", twitSchema);