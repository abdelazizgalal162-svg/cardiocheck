from fastapi.testclient import TestClient
import joblib
import pandas as pd
import pytest

from backend.app.main import app
from cardio import ARTIFACT


def sample_request():
    return {
        "age": 50,
        "gender": "female",
        "height_cm": 170,
        "weight_kg": 70,
        "systolic_mmhg": 120,
        "diastolic_mmhg": 80,
        "cholesterol": "normal",
        "glucose": "normal",
        "smoking": False,
        "alcohol_consumption": False,
        "physically_active": True,
    }


def test_health_uses_loaded_real_model():
    with TestClient(app) as client:
        response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "model_loaded": True}


def test_model_info_has_verified_metrics_and_feature_contract():
    with TestClient(app) as client:
        response = client.get("/api/v1/model-info")
    body = response.json()
    assert response.status_code == 200
    assert body["model_name"] == "HistGradientBoosting (tuned)"
    assert body["feature_count"] == 11
    assert body["test_metrics"]["test_roc_auc"] > 0.79


def test_valid_prediction_runs_actual_saved_pipeline():
    with TestClient(app) as client:
        response = client.post("/api/v1/predict", json=sample_request())
    body = response.json()
    assert response.status_code == 200
    assert body["prediction"] in (0, 1)
    assert body["label"] == f"dataset_class_{body['prediction']}"
    assert "not a diagnosis" in body["disclaimer"].lower()
    assert set(body["probabilities"]) == {"no_disease", "disease"}
    assert abs(sum(body["probabilities"].values()) - 1.0) < 1e-6


def test_returned_probabilities_match_saved_pipeline_classes():
    bundle = joblib.load(ARTIFACT)
    with TestClient(app) as client:
        response = client.post("/api/v1/predict", json=sample_request())
    assert response.status_code == 200
    # Translate through the public request contract and compare against the exact
    # saved estimator output, keyed by its class order rather than assumed order.
    from backend.app.schemas.prediction import AssessmentRequest
    request_values = AssessmentRequest.model_validate(sample_request()).to_model_values()
    frame = pd.DataFrame([[request_values[key] for key in bundle["features"]]], columns=bundle["features"])
    class_probabilities = dict(zip(map(int, bundle["pipeline"].classes_), bundle["pipeline"].predict_proba(frame)[0], strict=True))
    assert response.json()["prediction"] == int(bundle["pipeline"].predict(frame)[0])
    assert response.json()["probabilities"] == {
        "no_disease": pytest.approx(float(class_probabilities[0])),
        "disease": pytest.approx(float(class_probabilities[1])),
    }


def test_inference_failure_returns_safe_structured_server_error(monkeypatch):
    def fail_prediction(bundle, values):
        raise RuntimeError("internal model detail")

    monkeypatch.setattr("backend.app.api.routes.predict_with_probabilities", fail_prediction)
    with TestClient(app) as client:
        response = client.post("/api/v1/predict", json=sample_request())
    assert response.status_code == 500
    assert response.json()["detail"] == {
        "code": "inference_failed",
        "message": "The assessment could not be processed. Please try again later.",
    }
    assert "internal model detail" not in response.text


def test_invalid_pressure_relationship_returns_structured_422():
    payload = sample_request()
    payload.update(systolic_mmhg=79, diastolic_mmhg=80)
    with TestClient(app) as client:
        response = client.post("/api/v1/predict", json=payload)
    assert response.status_code == 422
    assert response.json()["error"]["code"] == "validation_error"


def test_missing_field_wrong_type_and_extra_field_rejected():
    with TestClient(app) as client:
        missing = client.post("/api/v1/predict", json={})
        wrong_type_payload = sample_request(); wrong_type_payload["age"] = "middle-aged"
        wrong_type = client.post("/api/v1/predict", json=wrong_type_payload)
        extra_payload = sample_request(); extra_payload["patient_id"] = "should-not-be-accepted"
        extra = client.post("/api/v1/predict", json=extra_payload)
    assert missing.status_code == 422
    assert wrong_type.status_code == 422
    assert extra.status_code == 422


def test_boundary_and_out_of_range_inputs():
    payload = sample_request()
    payload.update(age=100, height_cm=220, weight_kg=200, systolic_mmhg=250, diastolic_mmhg=200)
    with TestClient(app) as client:
        boundary = client.post("/api/v1/predict", json=payload)
        payload["age"] = 101
        invalid = client.post("/api/v1/predict", json=payload)
    assert boundary.status_code == 200
    assert invalid.status_code == 422
