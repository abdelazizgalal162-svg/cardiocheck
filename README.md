# CardioCheck — Intelligent Cardiovascular Insights

CardioCheck is an educational web application around the existing cardiovascular dataset classifier. A Next.js App Router site calls a FastAPI service, which validates submitted examples and runs the saved scikit-learn pipeline. It returns the existing dataset class prediction plus the saved estimator's `predict_proba()` values for both source classes. Those outputs are not calibrated or interpreted as a person's medical risk.

> **Educational use only.** This is not a clinical tool, diagnosis, personal risk estimate, or prediction of future disease. Do not use its output for health decisions. Use hypothetical examples only.

## Screenshots

Captured from the actual local website. The Results image uses a hypothetical example and a prediction returned by the saved model through FastAPI.

| Desktop landing | Desktop assessment | Desktop results |
|---|---|---|
| ![CardioCheck desktop landing page](docs/screenshots/landing-desktop.jpg) | ![CardioCheck desktop assessment page](docs/screenshots/assessment-desktop.jpg) | ![CardioCheck desktop results page](docs/screenshots/results-desktop.jpg) |

| Mobile landing | Mobile assessment | Mobile results |
|---|---|---|
| ![CardioCheck mobile landing page](docs/screenshots/landing-mobile.jpg) | ![CardioCheck mobile assessment page](docs/screenshots/assessment-mobile.jpg) | ![CardioCheck mobile results page](docs/screenshots/results-mobile.jpg) |

These are genuine captures from the running website. Mobile screenshots use a 390 × 844 responsive browser viewport. The Results capture uses a real prediction from the saved pipeline; it is not a fabricated sample.

## Run locally

Requirements: Python 3.11+, Node.js 22+, npm.

### 1. Start FastAPI from the project root

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements-dev.txt
uvicorn backend.app.main:app --reload --port 8000
```

API documentation: `http://localhost:8000/docs`; readiness: `http://localhost:8000/health`.

### 2. Start the website in another terminal

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. Development mode defaults to the local API at `http://localhost:8000`. To override it, set `NEXT_PUBLIC_API_BASE_URL` in `frontend/.env.local`. That environment file is ignored by Git.

## API

- `GET /health` — readiness and model-loaded state.
- `GET /api/v1/model-info` — model details and verified holdout metrics.
- `POST /api/v1/predict` — validated assessment mapped to the saved model's feature order; returns the original dataset class and the estimator's class probabilities (`no_disease`, `disease`).
- `GET /docs` — generated OpenAPI / Swagger reference.

Assessment inputs stay in browser memory for the current session and are not saved to an account or database. Hosting platforms may retain operational logs. Do not enter identifying or real patient information.

## Model and evaluation

The preserved artifact is `artifacts/cardio_pipeline.joblib`; required feature order and validation are shared through `cardio.py`. The pre-existing evaluation artifact reports an internal 20% stratified holdout with accuracy 0.7315, precision 0.7470, recall 0.6917, F1 0.7183, and ROC-AUC 0.8006 (n=13,719). These describe a dataset holdout, not clinical performance. The UI maps probability outputs by the saved estimator's `classes_` order. They are not calibrated clinical risk estimates. The web integration does not retrain or change the selected model.

See the [model card](docs/model-card.md), [methodology and limitations](docs/limitations.md), [market analysis](docs/market-analysis.md), and [demo walkthrough](docs/demo.md).

## Tests and build checks

From the project root:

```powershell
python -m pytest -q
```

From `frontend/`:

```powershell
npm ci
npm test
npm run typecheck
npm run lint
npm run build
```

The backend tests call the actual saved model. The browser workflow was checked locally from assessment through results using the live API. The status of screenshot, mobile, and Docker checks is listed in `docs/evaluation-checklist.md`.

## Deployment

The deployment target is two separate Vercel Hobby projects connected to this GitHub repository: the Next.js frontend uses `frontend/` as its Root Directory, while the FastAPI backend uses the repository root. The root `index.py`, `pyproject.toml`, and `vercel.json` configure the existing FastAPI app and include its model and metrics artifacts in the Python Function. No Render service is part of this deployment path.

Configure `NEXT_PUBLIC_API_BASE_URL` in the frontend project with the deployed backend origin. Configure `APP_ENV=production`, `CORS_ORIGINS` as the exact deployed frontend origin, and `LOG_LEVEL=INFO` in the backend project. Production frontend builds do not fall back to localhost; the backend refuses to start in production without CORS configuration. See the [Vercel deployment guide](docs/deployment.md) for the step-by-step setup and current verification status.

The raw dataset CSV is excluded from the release because the source listing does not provide a verifiable redistribution license. See [`data/README.md`](data/README.md) for instructions to obtain and place a local copy. The original notebook, trained model, metrics, and screenshots remain in the project.

## Project structure

```text
frontend/                 Next.js App Router, React, TypeScript, Tailwind, Lucide
backend/app/              FastAPI routes, schemas, lifecycle, model service
backend/tests/            API contract and real-model integration tests
artifacts/                Existing trained model and evaluation outputs
data/                     Dataset provenance and local CSV instructions (raw data excluded)
notebooks/                Original supplied notebook, unchanged
legacy/                   Previous Streamlit app, retained as a legacy reference
docs/                     Methodology, deployment, API, testing, screenshots
cardio.py                 Shared input validation and model boundary
docker-compose.yml        Local-development two-service Compose configuration
index.py                  Vercel Python Function entrypoint for FastAPI
pyproject.toml             Vercel Python app entrypoint and runtime version
vercel.json                Model-artifact inclusion and bundle exclusions
```
