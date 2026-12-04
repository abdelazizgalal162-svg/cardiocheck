# Existing Vercel deployment

CardioCheck uses the existing two-project Vercel Hobby setup connected to the GitHub repository [`abdelazizgalal162-svg/cardiocheck`](https://github.com/abdelazizgalal162-svg/cardiocheck). No additional projects, paid services, or billing changes are part of this release.

| Application | Existing production URL | Vercel project root | Required production setting |
|---|---|---|---|
| Next.js frontend | <https://cardiocheck-web.vercel.app/> | `frontend/` | `NEXT_PUBLIC_API_BASE_URL=https://cardiocheck-api.vercel.app` |
| FastAPI backend | <https://cardiocheck-api.vercel.app/> | repository root (`.`) | `APP_ENV=production`; `CORS_ORIGINS=https://cardiocheck-web.vercel.app`; `LOG_LEVEL=INFO` |

## Current release status

- **Locally verified:** final production frontend build, all backend and frontend tests, typecheck, lint, and desktop/mobile assessment-to-results runs against the real saved model.
- **Existing production services:** the URLs above are the previously configured services. This new code version has not been pushed or verified live yet.
- **Local reviewed commit:** `510d0c097e18908a73db5d61f8359551b316325d` on `main`.
- **Release action:** push the local commit to `main`. The existing Git-connected Vercel projects should build from that branch using their configured project roots. The backend changed to return `predict_proba()` output, so its existing project must also rebuild. The frontend depends on the added response fields and must rebuild as well.
- **Publishing status:** the connected GitHub integration has write access to the existing repository. The reviewed tree is being published to `main`; deployment and public workflow checks remain pending until the GitHub and Vercel services confirm them.
- **Billing:** keep both existing projects on Vercel Hobby. Do not select a paid upgrade or add billing details to complete this release.

## Verify existing project settings

In the existing `cardiocheck-web` project, confirm its Root Directory is `frontend` and its Production `NEXT_PUBLIC_API_BASE_URL` equals the backend origin above (no trailing slash). This value is embedded at build time, so redeploy the frontend after changing it.

In the existing `cardiocheck-api` project, confirm its Root Directory is the repository root and its Production variables are:

| Name | Value |
|---|---|
| `APP_ENV` | `production` |
| `CORS_ORIGINS` | `https://cardiocheck-web.vercel.app` |
| `LOG_LEVEL` | `INFO` |

The repository root `index.py`, `pyproject.toml`, `requirements.txt`, and `vercel.json` define the FastAPI entry point, dependencies, and function bundle. `vercel.json` includes the saved model and `artifacts/final_metrics.json`; it excludes the raw CSV, notebook, tests, and frontend assets from the API function bundle.

## Public release verification

After both existing projects finish deploying the pushed commit:

1. Open the frontend URL and visit Landing, Assessment, Methodology, About, Feedback, and Results.
2. Check backend readiness at <https://cardiocheck-api.vercel.app/health>; expect HTTP 200 and `{"status":"ok","model_loaded":true}`.
3. Check <https://cardiocheck-api.vercel.app/api/v1/model-info> and verify the model name, 11-feature contract, and holdout metrics.
4. Submit a hypothetical example through the public Assessment page. Confirm the response includes class `0` or `1` and the two real model class probabilities, which sum to one; confirm the Results page shows the matching source label and input summary.
5. Check that the browser request contains `Access-Control-Allow-Origin: https://cardiocheck-web.vercel.app`, and that no request goes to localhost.
6. Check Vercel deployment logs for startup or browser API errors and keep both projects on Hobby.

This workspace's local browser run confirmed the same workflow against the local FastAPI service and real saved artifact. That does not substitute for the public verification above.

## Data and secrets

The row-level `data/cardio_train.csv` stays excluded because the dataset listing did not provide verifiable redistribution terms. Users who need it for training should obtain it through the [original Kaggle listing](https://www.kaggle.com/datasets/sulianova/cardiovascular-disease-dataset), review its current terms, and place it at `data/cardio_train.csv` locally. Model inference does not require the CSV.

Do not commit `.env`, `.env.local`, Vercel credentials, tokens, or real assessment data. `.env.example` contains variable names and local-development examples only. The original notebook and model/evaluation artifacts remain preserved in the repository.
