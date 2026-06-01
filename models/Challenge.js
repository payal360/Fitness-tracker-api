const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({
  challengeName: {
    type: String,
    required: true
  },

  duration: {
    type: Number,
    required: true
  },

  goal: {
    type: String,
    required: true
  },

  progress: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Challenge", challengeSchema);