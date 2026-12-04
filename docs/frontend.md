# Frontend guide

## Stack and routes

The primary UI uses the Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons, and responsive design tokens in `frontend/app/globals.css`.

- `/` — product overview and API-sourced evaluation summary.
- `/assessment` — grouped input form and API prediction request.
- `/results` — class label and submitted-value review, held only in React memory for the current tab.
- `/methodology` — dataset, evaluation, model, and limitations.
- `/feedback` — an embedded public Google Form with an external fallback link. Responses are handled and stored by Google Forms, not in the CardioCheck application.

## API connection

`frontend/lib/api.ts` is the typed REST boundary. Configure `NEXT_PUBLIC_API_BASE_URL` to the API origin, without `/api/v1`. The local fallback is `http://localhost:8000`. The frontend maps friendly form selections to descriptive API values; numeric dataset category encodings are handled by the backend only.

## Local checks

From `frontend/`: `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

The result is intentionally not written to local storage or placed in a URL. Reloading or closing the tab clears the current assessment.

