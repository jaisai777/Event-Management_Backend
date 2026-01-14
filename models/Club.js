const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    startingDate: {
      type: Date,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    vision: {
      type: String,
      required: true
    },
    totalEvents: {
      type: Number,
      default: 0
    },
    totalRegistrations: {
      type: Number,
      default: 0
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);
module.exports = mongoose.model("Club", clubSchema);
