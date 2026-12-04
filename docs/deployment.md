# Existing Vercel deployment

CardioCheck uses the existing two-project Vercel Hobby setup connected to the GitHub repository [`abdelazizgalal162-svg/cardiocheck`](https://github.com/abdelazizgalal162-svg/cardiocheck). No additional projects, paid services, or billing changes are part of this release.

| Application | Existing production URL | Vercel project root | Required production setting |
|---|---|---|---|
| Next.js frontend | <https://cardiocheck-web.vercel.app/> | `frontend/` | `NEXT_PUBLIC_API_BASE_URL=https://cardiocheck-api.vercel.app` |
| FastAPI backend | <https://cardiocheck-api.vercel.app/> | repository root (`.`) | `APP_ENV=production`; `CORS_ORIGINS=https://cardiocheck-web.vercel.app` (`LOG_LEVEL` defaults to `INFO`) |

## Current release status

- **GitHub:** verified release commit `3e731ac047a65c551baf448d8c5b2b9e5b48b54e` is on `main` in the existing repository.
- **Vercel:** both existing production projects built that commit and reached `READY`: `cardiocheck-web` and `cardiocheck-api`.
- **Public workflow:** headless Chromium completed the live Landing → Assessment → Review → Results flow. A valid hypothetical example reached the public FastAPI origin and returned HTTP 200 with the real model class and probabilities. Health, model metadata, cross-origin preflight, and the exact frontend CORS origin also returned successfully.
- **Browser checks:** no page or console errors and no requests to localhost; the three public pages had no horizontal overflow at a 390 px mobile viewport. The saved desktop and mobile screenshots are in `docs/screenshots/`.
- **Billing:** only the two existing Vercel projects were used. No paid service, project, or billing change was made.

## Verify existing project settings

The existing `cardiocheck-web` project uses Root Directory `frontend`; its production `NEXT_PUBLIC_API_BASE_URL` is configured to the backend origin above (no trailing slash). The live browser prediction verified this setting.

In the existing `cardiocheck-api` project, confirm its Root Directory is the repository root and its Production variables are:

| Name | Value |
|---|---|
| `APP_ENV` | `production` |
| `CORS_ORIGINS` | `https://cardiocheck-web.vercel.app` |
| `LOG_LEVEL` | Optional; defaults to `INFO` |

The repository root `index.py`, `pyproject.toml`, `requirements.txt`, and `vercel.json` define the FastAPI entry point, dependencies, and function bundle. `vercel.json` includes the saved model and `artifacts/final_metrics.json`; it excludes the raw CSV, notebook, tests, and frontend assets from the API function bundle.

## Public release verification

The release verification already completed for the deployed commit. To repeat it after a future configuration or code change:

1. Open the frontend URL and visit Landing, Assessment, Methodology, About, Feedback, and Results.
2. Check backend readiness at <https://cardiocheck-api.vercel.app/health>; expect HTTP 200 and `{"status":"ok","model_loaded":true}`.
3. Check <https://cardiocheck-api.vercel.app/api/v1/model-info> and verify the model name, 11-feature contract, and holdout metrics.
4. Submit a hypothetical example through the public Assessment page. Confirm the response includes class `0` or `1` and the two real model class probabilities, which sum to one; confirm the Results page shows the matching source label and input summary.
5. Check that the browser request contains `Access-Control-Allow-Origin: https://cardiocheck-web.vercel.app`, and that no request goes to localhost.
6. Check Vercel deployment logs for startup or browser API errors and keep both projects on Hobby.

## Data and secrets

The row-level `data/cardio_train.csv` stays excluded because the dataset listing did not provide verifiable redistribution terms. Users who need it for training should obtain it through the [original Kaggle listing](https://www.kaggle.com/datasets/sulianova/cardiovascular-disease-dataset), review its current terms, and place it at `data/cardio_train.csv` locally. Model inference does not require the CSV.

Do not commit `.env`, `.env.local`, Vercel credentials, tokens, or real assessment data. `.env.example` contains variable names and local-development examples only. The original notebook and model/evaluation artifacts remain preserved in the repository.
