import json
import logging
from pathlib import Path

from cardio import load_bundle, predict_class, predict_with_probabilities as run_prediction

logger = logging.getLogger(__name__)
PROJECT_ROOT = Path(__file__).resolve().parents[3]
METRICS_PATH = PROJECT_ROOT / "artifacts" / "final_metrics.json"


def load_model_state() -> tuple[dict, dict]:
    """Load the trusted, versioned bundle once at application startup."""
    bundle = load_bundle()
    metrics = json.loads(METRICS_PATH.read_text(encoding="utf-8"))
    return bundle, metrics


def predict(bundle: dict, values: dict) -> int:
    try:
        return predict_class(values, bundle)
    except Exception:
        logger.exception("Model inference failed")
        raise


def predict_with_probabilities(bundle: dict, values: dict) -> tuple[int, dict[int, float]]:
    try:
        return run_prediction(values, bundle)
    except Exception:
        logger.exception("Model inference with probabilities failed")
        raise
