# CardioCheck web client

This Next.js App Router frontend provides the CardioCheck landing page, assessment, results, methodology, and feedback pages. It sends assessment input to the FastAPI service; prediction and feature preparation remain on the backend.

## Run locally

Use Node.js 22 and npm. Start the API from the project root first (see the root README), then run:

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. The default API URL is `http://localhost:8000`. To change it, set `NEXT_PUBLIC_API_BASE_URL` in `frontend/.env.local` and restart the frontend. This public build-time setting must not contain secrets.

## Quality checks

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

See the project [deployment guide](../docs/deployment.md) and [API contract](../docs/api.md). Assessment values are held in memory for the current browser session only and are not stored in an account or database.
