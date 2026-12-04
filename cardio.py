"""Small prediction and validation boundary shared by UI and tests."""
from pathlib import Path
from typing import Any

import joblib
import pandas as pd

ROOT = Path(__file__).resolve().parent
ARTIFACT = ROOT / "artifacts" / "cardio_pipeline.joblib"
FEATURES = ["age", "gender", "height", "weight", "ap_hi", "ap_lo", "cholesterol", "gluc", "smoke", "alco", "active"]


def validate_measurements(values: dict[str, Any]) -> None:
    if not isinstance(values, dict):
        raise ValueError("Measurements must be supplied as a mapping.")
    missing = set(FEATURES) - set(values)
    if missing:
        raise ValueError(f"Missing measurements: {', '.join(sorted(missing))}")
    try:
        for key in FEATURES:
            value = float(values[key])
            if not pd.notna(value):
                raise ValueError(f"{key} must be a finite number.")
    except (TypeError, ValueError) as exc:
        raise ValueError(f"Invalid measurement: {exc}") from exc
    checks = {"age": (18, 100), "gender": (1, 2), "height": (120, 220), "weight": (30, 200),
              "ap_hi": (70, 250), "ap_lo": (40, 200), "cholesterol": (1, 3), "gluc": (1, 3),
              "smoke": (0, 1), "alco": (0, 1), "active": (0, 1)}
    for key, (low, high) in checks.items():
        value = float(values[key])
        if not low <= value <= high:
            raise ValueError(f"{key} must be between {low} and {high}.")
        if key in {"gender", "cholesterol", "gluc", "smoke", "alco", "active"} and not value.is_integer():
            raise ValueError(f"{key} must use a valid category value.")
    if float(values["ap_hi"]) <= float(values["ap_lo"]):
        raise ValueError("Systolic pressure must be greater than diastolic pressure.")


def load_bundle(path: Path = ARTIFACT) -> dict:
    bundle = joblib.load(path)
    if not isinstance(bundle, dict) or not {"pipeline", "features", "model_name"}.issubset(bundle):
        raise ValueError("The model bundle is incomplete.")
    if list(bundle["features"]) != FEATURES:
        raise ValueError("Model feature order does not match the application contract.")
    return bundle


def predict_class(values: dict[str, Any], bundle: dict | None = None) -> int:
    prediction, _ = predict_with_probabilities(values, bundle)
    return prediction


def predict_with_probabilities(values: dict[str, Any], bundle: dict | None = None) -> tuple[int, dict[int, float]]:
    """Return the existing class prediction and estimator probabilities keyed by source class."""
    validate_measurements(values)
    bundle = bundle or load_bundle()
    ordered = pd.DataFrame([[values[key] for key in bundle["features"]]], columns=bundle["features"])
    pipeline = bundle["pipeline"]
    classes = [int(value) for value in getattr(pipeline, "classes_", [])]
    if sorted(classes) != [0, 1] or not hasattr(pipeline, "predict_proba"):
        raise ValueError("The saved estimator does not expose the expected binary class probabilities.")
    prediction = int(pipeline.predict(ordered)[0])
    raw_probabilities = pipeline.predict_proba(ordered)[0]
    probabilities = {label: float(probability) for label, probability in zip(classes, raw_probabilities, strict=True)}
    if prediction not in probabilities or abs(sum(probabilities.values()) - 1.0) > 1e-6:
        raise ValueError("The saved estimator returned inconsistent class probabilities.")
    return prediction, probabilities
