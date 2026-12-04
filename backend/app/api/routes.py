from fastapi import APIRouter, HTTPException, Request

from backend.app.schemas.prediction import AssessmentRequest, ModelInfoResponse, PredictionResponse
from backend.app.services.model_service import predict_with_probabilities

router = APIRouter()


@router.get("/model-info", response_model=ModelInfoResponse)
def model_info(request: Request):
    bundle = request.app.state.model_bundle
    metrics = request.app.state.metrics
    return ModelInfoResponse(
        model_name=bundle["model_name"],
        artifact_version=bundle["artifact_version"],
        feature_count=len(bundle["features"]),
        features=bundle["features"],
        target="cardio",
        age_unit="years",
        test_metrics={key: float(metrics[key]) for key in (
            "test_accuracy", "test_precision", "test_recall", "test_f1", "test_roc_auc"
        )},
        test_samples=sum(int(metrics["classification_report"][label]["support"]) for label in ("class 0", "class 1")),
        intended_use="Educational demonstration of a dataset classification label.",
        clinical_status="Not clinically validated; not a diagnosis or individual risk estimate.",
    )


@router.post("/predict", response_model=PredictionResponse)
def create_prediction(payload: AssessmentRequest, request: Request):
    bundle = request.app.state.model_bundle
    try:
        result, class_probabilities = predict_with_probabilities(bundle, payload.to_model_values())
    except Exception as exc:
        raise HTTPException(status_code=500, detail={
            "code": "inference_failed",
            "message": "The assessment could not be processed. Please try again later.",
        }) from exc
    return PredictionResponse(
        prediction=result,
        label=f"dataset_class_{result}",
        probabilities={
            "no_disease": class_probabilities[0],
            "disease": class_probabilities[1],
        },
        model_name=bundle["model_name"],
        disclaimer=("Educational model output only. This is not a diagnosis, clinical risk estimate, "
                    "or substitute for professional medical advice."),
    )
