import os
import warnings
warnings.filterwarnings('ignore')

import joblib
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:5000"])

# ── Load model once at startup ──────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
model = joblib.load(MODEL_PATH)
print(f"[MindCare ML] Model loaded successfully: {type(model).__name__}")
print(f"[MindCare ML] Classes: {model.classes_}")

# Exact feature names and order required by the model
FEATURE_COLUMNS = [
    "age",
    "gender",
    "daily_social_media_hours",
    "platform_usage",
    "sleep_hours",
    "screen_time_before_sleep",
    "academic_performance",
    "physical_activity",
    "social_interaction_level",
    "stress_level",
    "anxiety_level",
    "addiction_level",
]

NUMERIC_FEATURES = [
    "age", "daily_social_media_hours", "sleep_hours",
    "screen_time_before_sleep", "academic_performance",
    "physical_activity", "stress_level", "anxiety_level", "addiction_level"
]

CATEGORICAL_FEATURES = ["gender", "platform_usage", "social_interaction_level"]

CLASS_LABELS = {
    0: "Low Depression Risk",
    1: "High Depression Risk"
}


def validate_input(data: dict):
    """Validate that all required fields are present and have valid types."""
    errors = []
    for col in FEATURE_COLUMNS:
        if col not in data or data[col] is None or data[col] == "":
            errors.append(f"Missing required field: {col}")
    if errors:
        return False, errors

    # Validate numeric ranges
    num_ranges = {
        "age": (10, 100),
        "daily_social_media_hours": (0, 24),
        "sleep_hours": (0, 24),
        "screen_time_before_sleep": (0, 24),
        "academic_performance": (0, 4),
        "physical_activity": (0, 7),
        "stress_level": (1, 10),
        "anxiety_level": (1, 10),
        "addiction_level": (1, 10),
    }
    for col, (lo, hi) in num_ranges.items():
        try:
            val = float(data[col])
            if not (lo <= val <= hi):
                errors.append(f"{col} must be between {lo} and {hi}, got {val}")
        except (ValueError, TypeError):
            errors.append(f"{col} must be a number, got: {data[col]}")

    # Validate categoricals
    valid_cats = {
        "gender": ["female", "male"],
        "platform_usage": ["Both", "Instagram", "TikTok"],
        "social_interaction_level": ["high", "low", "medium"],
    }
    for col, valid in valid_cats.items():
        if data.get(col) not in valid:
            errors.append(f"{col} must be one of {valid}, got: {data.get(col)!r}")

    return len(errors) == 0, errors


@app.route("/", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "service": "MindCare AI ML Service",
        "model": type(model).__name__,
        "features": FEATURE_COLUMNS,
        "classes": [int(c) for c in model.classes_],
        "class_labels": CLASS_LABELS,
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)
        if not data:
            return jsonify({"success": False, "error": "No JSON body provided"}), 400

        # Validate input
        is_valid, errors = validate_input(data)
        if not is_valid:
            return jsonify({"success": False, "error": "Validation failed", "details": errors}), 422

        # Build DataFrame with exact feature order
        row = {col: data[col] for col in FEATURE_COLUMNS}
        # Cast numeric fields
        for col in NUMERIC_FEATURES:
            row[col] = float(row[col])

        df = pd.DataFrame([row], columns=FEATURE_COLUMNS)

        # Run prediction
        prediction_raw = model.predict(df)[0]
        prediction_int = int(prediction_raw)
        prediction_label = CLASS_LABELS.get(prediction_int, str(prediction_raw))

        # Build probability dict if supported
        probabilities = None
        confidence = None
        if hasattr(model, "predict_proba"):
            proba = model.predict_proba(df)[0]
            probabilities = {
                CLASS_LABELS.get(int(cls), str(cls)): round(float(p), 4)
                for cls, p in zip(model.classes_, proba)
            }
            confidence = round(float(proba[prediction_int]), 4)

        return jsonify({
            "success": True,
            "prediction": prediction_label,
            "prediction_code": prediction_int,
            "confidence": confidence,
            "probabilities": probabilities,
            "message": "Prediction generated successfully",
            "disclaimer": (
                "This result is an experimental AI screening insight only. "
                "It is NOT a clinical diagnosis. Please consult a licensed "
                "mental health professional for any health concerns."
            )
        })

    except Exception as exc:
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": f"Prediction failed: {str(exc)}"}), 500


@app.route("/api/model-info", methods=["GET"])
def model_info():
    """Return model metadata for the frontend."""
    return jsonify({
        "model_type": type(model).__name__,
        "features": FEATURE_COLUMNS,
        "numeric_features": NUMERIC_FEATURES,
        "categorical_features": CATEGORICAL_FEATURES,
        "classes": {str(int(c)): CLASS_LABELS[int(c)] for c in model.classes_},
        "supports_proba": hasattr(model, "predict_proba"),
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=False)
