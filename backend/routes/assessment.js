const express = require("express");
const axios = require("axios");
const { protect } = require("../middleware/auth");
const Assessment = require("../models/Assessment");
const User = require("../models/User");

const router = express.Router();
const ML_URL = process.env.ML_SERVICE_URL || "http://localhost:5001";

// POST /api/assessments  — submit assessment, call ML, save result
router.post("/", protect, async (req, res) => {
  try {
    const inputs = req.body;

    // Forward to Python ML service
    let mlResult;
    try {
      const response = await axios.post(`${ML_URL}/api/predict`, inputs, {
        timeout: 15000,
      });
      mlResult = response.data;
    } catch (mlErr) {
      const detail = mlErr.response?.data || mlErr.message;
      return res.status(502).json({
        error: "ML service error",
        detail,
      });
    }

    if (!mlResult.success) {
      return res.status(422).json({ error: mlResult.error, details: mlResult.details });
    }

    // Save to DB
    const assessment = await Assessment.create({
      userId: req.user._id,
      inputs,
      prediction: mlResult.prediction,
      prediction_code: mlResult.prediction_code,
      confidence: mlResult.confidence,
      probabilities: mlResult.probabilities,
    });

    // Increment user assessment count
    await User.findByIdAndUpdate(req.user._id, { $inc: { assessmentCount: 1 } });

    res.status(201).json({
      success: true,
      assessment,
      prediction: mlResult.prediction,
      prediction_code: mlResult.prediction_code,
      confidence: mlResult.confidence,
      probabilities: mlResult.probabilities,
      disclaimer: mlResult.disclaimer,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/assessments  — get user's assessment history
router.get("/", protect, async (req, res) => {
  try {
    const assessments = await Assessment.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    // Build stats
    const total = assessments.length;
    const highRisk = assessments.filter((a) => a.prediction_code === 1).length;
    const lowRisk = assessments.filter((a) => a.prediction_code === 0).length;

    res.json({
      success: true,
      assessments,
      stats: { total, highRisk, lowRisk },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/assessments/:id  — get single assessment
router.get("/:id", protect, async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!assessment)
      return res.status(404).json({ error: "Assessment not found" });
    res.json({ success: true, assessment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
