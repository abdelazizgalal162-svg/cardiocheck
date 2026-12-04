# Backend guide

The FastAPI service is under `backend/app/`.

- `main.py` — app lifecycle, CORS, health route, and structured validation errors.
- `api/routes.py` — model metadata and prediction endpoints.
- `schemas/prediction.py` — strict request and response models, ranges, categories, and blood pressure relationship.
- `services/model_service.py` — one-time bundle/metrics loading and inference boundary.
- Root `cardio.py` — shared input validation, stable feature order, saved pipeline loading, and inference.

At startup the model bundle is loaded once. Each request is validated using Pydantic, translated from descriptive values to the dataset's category codes, validated again by `cardio.py`, ordered against the model artifact, and passed to the saved sklearn pipeline. The response includes the predicted class and the saved estimator's `predict_proba()` values keyed by the model's class order. These are educational model outputs, not calibrated clinical risks. The service does not write requests to a database or log input values.

Run locally from the repository root with `uvicorn backend.app.main:app --reload --port 8000`. The production image is defined by `backend/Dockerfile`. Set `CORS_ORIGINS` to a comma-separated exact allowlist in production; credentials are disabled.
