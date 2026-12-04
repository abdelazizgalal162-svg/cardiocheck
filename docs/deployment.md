# Vercel deployment

CardioCheck is configured for two separate Vercel Hobby projects connected to the same personal GitHub repository. This deployment guide covers the existing architecture; it does not use Render or any paid hosting product.

## Current status

- **Verified locally:** the frontend reads `NEXT_PUBLIC_API_BASE_URL`, does not use a localhost fallback in production, and the FastAPI app requires `CORS_ORIGINS` when `APP_ENV=production`.
- **Configured in this repository:** the frontend and backend project roots are documented below; the backend has a root `index.py` FastAPI entrypoint and a Python dependency manifest. `vercel.json` includes the model pipeline and evaluation metrics needed at inference and excludes the dataset and unrelated files.
- **Not yet verified:** Vercel project creation, deployment URLs, environment-variable values in Vercel, public endpoint health, cross-origin requests, and the live prediction workflow. Do not treat the example domain names below as deployed URLs.
- **Account plan:** the connected Vercel workspace was previously observed on Hobby. Vercel describes Hobby as free for personal, non-commercial use. This educational project must remain within that plan's terms and usage limits. No billing upgrade is authorized.

## Prerequisites

1. Push the reviewed project commit to the repository's default branch.
2. Sign in to the Vercel account and keep the Hobby plan selected.
3. In Vercel's Git repository connection screen, grant access only to `abdelazizgalal162-svg/cardiocheck` if repository-level selection is available.

## Create the FastAPI backend project

1. In Vercel, choose **Add New → Project** and import `abdelazizgalal162-svg/cardiocheck`.
2. Set **Project Name** to `cardiocheck-api` and **Root Directory** to `.` (the repository root). Leave the root directory setting at the repository root; this is where `index.py`, `pyproject.toml`, and `requirements.txt` live.
3. Use the FastAPI/Python framework detection. The root `index.py` exports the existing `backend.app.main:app`; `vercel.json` includes `cardio.py`, `artifacts/cardio_pipeline.joblib`, and `artifacts/final_metrics.json` in that Function.
4. Add these **Production** environment variables before the first production deployment:

   | Name | Value |
   | --- | --- |
   | `APP_ENV` | `production` |
   | `CORS_ORIGINS` | `https://<actual-frontend-domain>` |
   | `LOG_LEVEL` | `INFO` |

5. Deploy, then verify `https://<actual-backend-domain>/health` returns HTTP 200 and JSON containing `"model_loaded": true`. Also verify `/api/v1/model-info`.

## Create the Next.js frontend project

1. In Vercel, import the same repository again as a new project; do not use the API project.
2. Set **Project Name** to `cardiocheck` and **Root Directory** to `frontend`. Vercel should detect Next.js.
3. Add `NEXT_PUBLIC_API_BASE_URL` with the exact HTTPS origin of the deployed backend, without a trailing slash (for example, `https://<actual-backend-domain>`). Add it to **Production** and any preview environments that need to call the production API.
4. Deploy. Record the real production domain Vercel assigns, then update the backend's `CORS_ORIGINS` to that exact origin. Redeploy the backend after changing the variable; redeploy the frontend if its API URL changed.

## Verify the public workflow

Use the real Vercel-assigned URLs, not placeholders:

1. Open the frontend origin and check Landing, Assessment, and Results navigation.
2. Load the backend `/health` and `/api/v1/model-info` endpoints.
3. Submit a hypothetical, valid assessment from the public frontend; confirm the result is returned by the deployed API.
4. Submit invalid values and verify the form/API displays validation feedback.
5. In browser developer tools, confirm the prediction request succeeds and the response includes the frontend origin in `Access-Control-Allow-Origin`. Confirm there are no API requests to localhost.
6. Review the Vercel deployment logs and confirm both projects remain on Hobby with no paid add-ons or billing changes.

## Repository and data handling

`data/cardio_train.csv` is intentionally not tracked because the upstream listing did not provide a verifiable redistribution license. The saved inference model and metrics are tracked and included by the backend deployment configuration. The source notebook is retained in the repository and excluded from the deployed Python Function bundle. Refer to [`../data/README.md`](../data/README.md) for local dataset setup.

Do not commit `.env` files, credentials, tokens, or local dataset files. The expected local variable names are listed in `.env.example`; frontend local settings belong in the ignored `frontend/.env.local`.

## Troubleshooting

- **Backend fails at startup:** check that Vercel used the repository root, detected Python, and installed the root `requirements.txt`; verify `APP_ENV` and `CORS_ORIGINS` are set in the Production environment.
- **Model file missing:** inspect the backend build output for `artifacts/cardio_pipeline.joblib` and `artifacts/final_metrics.json`; both must be included in the Function bundle.
- **Browser CORS error:** make `CORS_ORIGINS` exactly match the frontend's deployed origin, including scheme and excluding a path or trailing slash, then redeploy the backend.
- **Frontend says service is unconfigured:** check the Production value of `NEXT_PUBLIC_API_BASE_URL` and redeploy the frontend. `NEXT_PUBLIC_` values are embedded during the build.
- **Hobby restriction or quota is reached:** do not enable billing or upgrade. Pause deployment and investigate within the free plan limits first.
