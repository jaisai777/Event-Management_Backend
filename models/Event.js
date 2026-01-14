const mongoose = require("mongoose");

/**
 * Event Schema
 * This schema stores both upcoming and completed events
 * related to a specific club.
 */
const eventSchema = new mongoose.Schema(
  {
    // 🔗 Reference to the club conducting the event
    clubId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Club",
      required: true
    },

    // 🏷️ Event name
    title: {
      type: String,
      required: true,
      trim: true
    },

    // 📅 Date of the event
    eventDate: {
      type: Date,
      required: true
    },

    // 🔄 Status of event lifecycle
    // upcoming → completed
    status: {
      type: String,
      enum: ["upcoming", "completed"],
      default: "upcoming"
    },

    // 📝 Description for upcoming events
    // Explains how the event will be conducted
    upcomingDescription: {
      type: String
    },

    // 📝 Description for completed events
    // Explains how the event went
    completedDescription: {
      type: String
    },

    // 👥 Number of students registered
    participantsCount: {
      type: Number,
      default: 0
    },

    // 🖼️ Images uploaded after event completion
    images: [
      {
        type: String // image URL or file path
      }
    ],

    // 👤 Admin who created the event
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("Event", eventSchema);
