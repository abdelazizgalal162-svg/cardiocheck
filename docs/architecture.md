# Architecture

```mermaid
flowchart LR
  U[User] --> N[Next.js App Router]
  N -->|typed REST JSON| F[FastAPI]
  F --> S[Pydantic schema and category mapping]
  S --> C[Shared cardio.py validation and feature order]
  C --> M[Loaded scikit-learn Pipeline]
  M --> R[Dataset class 0 or 1]
  D[Unchanged source CSV] --> T[Existing train_model.py]
  T --> A[Versioned model artifacts]
  A --> M
```

## Frontend

The App Router website is in `frontend/`. Server-rendered pages provide the landing, methodology, and feedback content. Client components handle navigation, API calls, assessment input, and result presentation. The typed REST client knows only the user-facing JSON schema. It does not duplicate model preprocessing. Assessment and output state stays in React memory for the current tab; there is no local storage, account, or database.

## Backend

The FastAPI application is in `backend/app/`. During lifespan startup, it loads the trusted model bundle and metrics once. Pydantic schemas reject missing, out-of-range, incorrectly typed, and unexpected fields. The request schema maps user-facing values to source dataset numeric categories, then calls shared `cardio.py` validation and inference. `cardio.py` enforces the model feature order and invokes the saved pipeline. The API returns the predicted dataset class, both estimator probability values in the verified class order, and an explicit non-clinical disclaimer. These probabilities are not calibrated clinical risks.

`GET /health` reports model readiness. `/api/v1/model-info` serves artifact metadata and stored evaluation metrics. `/api/v1/predict` runs inference. FastAPI generates the OpenAPI schema and interactive documentation at `/docs`.

## Deployment topology

Frontend and backend are separate services. Docker Compose joins them locally with health checks. The deployed application uses the existing two-project Vercel setup: Next.js with `frontend/` as its project root and FastAPI with the repository root as its project root. The frontend's public API origin is a build-time environment value. The backend CORS allowlist matches the exact hosted frontend origin. There is no database, auth system, or patient history.

The Streamlit app is kept under `legacy/` as a reference and is not the primary product.
