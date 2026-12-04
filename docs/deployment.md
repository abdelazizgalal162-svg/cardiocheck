# Deployment guide

This guide describes publishing the existing CardioCheck project. The account repository [abdelazizgalal162-svg/cardiocheck](https://github.com/abdelazizgalal162-svg/cardiocheck) has been created as private. At the time of this update, its `main` branch contains only the initial README; the reviewed project files have not been pushed, and no hosting service has been deployed.

## 1. Review before public upload

The root `.gitignore` excludes local environment files, keys, generated work, output archives, and `data/*.csv`. The frontend ignores its `.env*` files. Keep `.env.example`; it contains local development values only. Run `git status --short` and a text-only secret scan before staging.

The original notebook identifies the source as Kaggle's Cardiovascular Disease Dataset by `sulianova` ([source listing](https://www.kaggle.com/datasets/sulianova/cardiovascular-disease-dataset)). The source page did not expose readable license terms that could be verified during this review, and an available metadata index reports the license as unknown ([metadata index](https://free2aitools.com/dataset/sulianova/cardiovascular-disease-dataset)). Therefore, the raw CSV is excluded from Git and the project archive; do not add it to a public repository unless the source owner or Kaggle listing provides clear redistribution terms. See `data/README.md` for local acquisition and placement instructions. The saved model bundle and metrics remain included and are sufficient for inference; Docker copies only the model, metrics, shared prediction module, and backend application.

## 2. Publish the local project to GitHub

1. Use the existing private `cardiocheck` repository under `abdelazizgalal162-svg`; do not create a duplicate.
2. Open PowerShell in the project root. This workspace has a local `main` branch with a reviewed commit and the Git remote configured.
3. Before pushing, inspect `git status --short`, `git ls-files`, and the commit summary. Confirm no `.env`, API keys, personal data, raw CSV, or generated output is tracked. The complete project is committed locally; the remote currently contains only its initial README.

   ```powershell
   git status --short
   git log -1 --stat
   ```

4. Once the connected-account upload restriction is cleared, push the reviewed local commit:

   ```powershell
   git push -u origin main
   ```

If Git prompts for author identity, set your own `user.name` and `user.email`; do not use someone else's identity. Authenticate through GitHub's approved sign-in flow. No credentials belong in project files.

## 3. Create the Vercel project

1. In Vercel, import the GitHub repository.
2. Set **Root Directory** to `frontend` and keep the Next.js framework preset. Use Node.js 22.x.
3. Deploy once to obtain the project's production domain. The pages can render before the API is connected; assessment and live model metrics require the backend URL.
4. Copy the exact production origin, such as `https://<project>.vercel.app`. Do not include a route or `/api/v1` suffix.

## 4. Deploy the API to Render

The root `render.yaml` defines the API service and uses `backend/Dockerfile` with the repository root as its Docker build context.

1. In Render, create a **Blueprint** from the GitHub repository and select its root `render.yaml`.
2. When prompted for `CORS_ORIGINS`, enter the exact Vercel production origin from the previous step. Use `https://<project>.vercel.app`; add other origins only when you intentionally support them.
3. Deploy the `cardiocheck-api` web service. Render supplies `PORT`; the container binds to `0.0.0.0:$PORT`. The `/health` endpoint is configured as the health check.
4. Copy the actual Render service URL from its dashboard. Verify these endpoints:
   - `https://<render-service>.onrender.com/health`
   - `https://<render-service>.onrender.com/api/v1/model-info`
   - `https://<render-service>.onrender.com/docs`

The service needs no API key or database. `CORS_ORIGINS` is required in production; production startup does not fall back to localhost.

## 5. Connect and verify Vercel

1. In Vercel, open the project's **Settings → Environment Variables**.
2. Add `NEXT_PUBLIC_API_BASE_URL` with the Render origin, for example `https://<render-service>.onrender.com` (no trailing path).
3. Apply it to Production and redeploy. This `NEXT_PUBLIC_` value is visible to browsers and must never contain a secret.
4. Open the deployed site, check that the holdout metrics load, submit only a hypothetical example, and verify the result page. Confirm the browser's API request succeeds under the configured CORS origin.
5. If you use Vercel preview deployments, add the exact preview origins to Render's comma-separated `CORS_ORIGINS` or keep previews disconnected from the production API.

Vercel environment changes apply to new deployments, so redeploy after changing the API URL. Hosting plans and cold-start behavior can change; review current pricing, limits, and logging/privacy settings in both providers before choosing a public plan.

## 6. Local Docker Compose

Docker Compose is for local development. It supplies `localhost` origins and maps the API to port 8000. From the project root, install Docker Desktop / Engine and Compose, then run:

```powershell
docker compose config
docker compose up --build
```

Open `http://localhost:3000`, check `http://localhost:8000/health`, and use `http://localhost:8000/docs`. For a standalone frontend image build, pass `--build-arg NEXT_PUBLIC_API_BASE_URL=https://<your-api-origin>`; the production Docker build fails when this value is missing. The backend Docker image uses Render's `PORT` when present and defaults to port 10000.

## Status

- **Verified locally:** complete backend test suite (22 passed), frontend component tests (5 passed), TypeScript check, lint, six browser screenshots, and real model inference through the API.
- **Verified locally:** clean Next.js 16.5.0 Turbopack production build on Node.js 26.13.1. The initial failures came from this environment blocking Turbopack's loopback worker connection; granting local-network access allowed the unchanged project configuration to build successfully.
- **Not verified here:** Docker image build/Compose startup (Docker is not installed in this environment), provider builds, domain/CORS behavior on hosted services, and public availability.
- **Blocked:** complete source upload to GitHub and deploy Vercel/Render. The local working tree and tests are ready, but the private remote branch contains only `README.md`; an automatic review rejected further project-file transfer. Vercel account access is available, but no project exists yet. Render's GitHub OAuth and email verification are complete and its dashboard is accessible; no service has been created because the repository source is incomplete. Dataset redistribution rights remain unverified, so the CSV stays excluded.
