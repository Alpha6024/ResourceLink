const mongoose = require("mongoose");

const agreementSchema = new mongoose.Schema(
  {
    twit: { type: mongoose.Schema.Types.ObjectId, ref: "Twit", required: true },
    offerer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    requester: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    terms: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["pending", "active", "completed", "cancelled"],
      default: "pending",
    },
    offererSigned: { type: Boolean, default: false },
    requesterSigned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Agreement", agreementSchema);