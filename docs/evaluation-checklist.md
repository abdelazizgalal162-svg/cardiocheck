# Pre-release verification checklist

## Verified in this workspace

| Check | Result | Evidence |
|---|---|---|
| Backend tests | **23 passed**, 2 environment/dependency warnings | `python -m pytest backend/tests tests -q` |
| Frontend tests | **7 passed** across 2 files | `cd frontend; npm test -- --reporter=dot` |
| TypeScript | Passed | `cd frontend; npm run typecheck` |
| ESLint | Passed with no warnings | `cd frontend; npm run lint` |
| Production build | Passed on Next.js 16.5.0 / Turbopack | `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000 npm run build` (local screenshot run); the same build also passed with the existing public API URL |
| Real prediction workflow | Passed locally in production Next.js build using the actual FastAPI service and saved model | Desktop and mobile examples returned class 0 and `no_disease: 0.5959609429565836`, `disease: 0.40403905704341636`; the form review summary and displayed percentages matched the API response |
| Browser console and overflow | No page errors or console errors; no horizontal overflow on Landing, Assessment, or Results at desktop 1440 px and mobile 390 px | Automated Chromium run; mobile navigation links were also checked |
| Screenshots | Six genuine captures saved | `docs/screenshots/` (three pages at desktop and mobile viewports); Results captures follow real saved-model predictions |
| Dataset release handling | CSV remains ignored and absent from the tracked file list | `.gitignore` excludes `data/*.csv`; local acquisition instructions are in `data/README.md` |
| Model/research preservation | Saved pipeline, evaluation results, original notebook and inference artifacts retained | No model retraining; original notebook untouched |
| Inference artifact availability | Model and metrics files are included in the backend Vercel Function configuration | `vercel.json` includes `artifacts/cardio_pipeline.joblib` and `artifacts/final_metrics.json` |
| GitHub release | **Pushed to `main`** | `3e731ac047a65c551baf448d8c5b2b9e5b48b54e` in `abdelazizgalal162-svg/cardiocheck` |
| Vercel production deployments | **Both READY** on the release commit | Existing `cardiocheck-web` and `cardiocheck-api` projects |
| Public prediction flow | **Passed** in headless Chromium | Public frontend submitted a hypothetical assessment to the public API; HTTP 200, real class/probabilities rendered, exact CORS origin allowed |
| Public mobile layout | **Passed at 390 px** | Landing, Assessment, and Results had no horizontal overflow |
| Public browser errors | **None observed** | No page errors, console errors, or localhost requests during the live flow |

The backend test command needed local network permission because Windows TestClient starts its lifespan runner using local sockets. With that permission granted, the complete suite passed; no tests were skipped or relaxed. The two warnings are a Starlette/httpx deprecation notice and joblib's inability to detect physical core count in this environment.

## Remaining verification

| Check | Status |
|---|---|
| Docker build | Not run; Docker CLI/engine availability was not established for this verification session. |
