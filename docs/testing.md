# Testing guide

## Backend and shared model boundary

At project root, install `backend/requirements-dev.txt` and run `python -m pytest -q`. The existing 15 shared validation/model tests remain. API integration tests use FastAPI `TestClient` with the actual saved model and check health, metadata, prediction, missing/incorrect/extra fields, ranges, and blood pressure constraints.

## Frontend

From `frontend/`, run:

```bash
npm ci
npm test
npm run typecheck
npm run lint
npm run build
```

Component tests cover grouped inputs, no prefilled health values, inline blood-pressure validation, API success navigation, and recoverable API errors. A browser-based visual check is separate from these component tests.

## End-to-end manual verification

Run both local services and open `http://localhost:3000`:

1. Navigate from the landing page to assessment.
2. Submit with a missing field and confirm native required-field feedback.
3. Enter systolic pressure below diastolic and confirm the inline message.
4. Submit a complete hypothetical example; confirm the real API returns a dataset class and the result page displays submitted values.
5. Refresh the result page; confirm the in-memory result is cleared.
6. Stop the API; confirm the frontend shows a connection error and allows retry.
7. Check narrow and wide viewport layouts and keyboard focus through the navigation and form.

Do not enter real patient or identifiable data.
