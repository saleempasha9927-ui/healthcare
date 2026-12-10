const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Input features (exact model columns)
    inputs: {
      age: Number,
      gender: String,
      daily_social_media_hours: Number,
      platform_usage: String,
      sleep_hours: Number,
      screen_time_before_sleep: Number,
      academic_performance: Number,
      physical_activity: Number,
      social_interaction_level: String,
      stress_level: Number,
      anxiety_level: Number,
      addiction_level: Number,
    },
    // Model output
    prediction: { type: String, required: true },
    prediction_code: { type: Number, required: true },
    confidence: { type: Number },
    probabilities: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);
