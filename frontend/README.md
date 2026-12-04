# CardioCheck web client

This Next.js App Router frontend provides the CardioCheck landing page, assessment, results, methodology, and feedback pages. It sends assessment input to the FastAPI service; prediction and feature preparation remain on the backend.

The Feedback page embeds the public CardioCheck Google Form and includes a link to open it separately. Google Forms handles response collection and storage; the application does not receive or store responses. The form URL is a public responder URL, not a credential. Do not request health information in feedback submissions.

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

