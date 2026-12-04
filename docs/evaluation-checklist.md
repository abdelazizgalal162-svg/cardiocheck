# Academic and engineering checklist

| Requirement | Evidence | Verification/status |
|---|---|---|
| User flow and visual design | Landing, assessment, result, methodology, feedback pages | Desktop pages inspected in the live local browser; homepage and real API assessment flow confirmed |
| Mobile responsiveness | CSS breakpoints and responsive form/navigation styles | Landing, Assessment, Results, and navigation inspected at 400 × 642; no horizontal overflow observed; all three screenshots saved |
| Form validation and errors | Required fields, numeric constraints, blood-pressure relationship rule, API errors | Frontend tests cover invalid pressure, service error, retry, and pending-submit prevention; backend rejects invalid and malformed requests |
| Safety and result meaning | Result and methodology pages | Visible non-diagnostic language; only a dataset class label is returned |
| API and model integration | FastAPI lifecycle and saved model artifact | `python -m pytest -vv -s`: 22 passed, 2 warnings. Initial TestClient stall was caused by Windows local socket-pair restrictions during AnyIO portal startup; granting local-network access resolved it. Browser prediction returned a real model label through FastAPI |
| Frontend quality | Component suite and production tooling | `npm test`: 5 passed; TypeScript and ESLint pass; clean `npm run build` passes with Next.js 16.5.0 Turbopack on Node.js 26.13.1 after local-network access allowed its loopback worker connection |
| Existing model and research | `artifacts/`, `data/`, `notebooks/`, `train_model.py` | Existing model and original notebook preserved; local CSV retained but excluded from public release pending a verifiable redistribution license; no retraining for this web integration |
| Reproducible setup | Python requirements, npm lockfile, Docker Compose | Local instructions and container definitions are present; Docker build not run because Docker is unavailable in this environment |
| Documentation | Root README and `docs/` guides | Architecture, setup, API, deployment, user, model, limitations, market, and demo documentation included |
| Screenshot files | `docs/screenshots/` | Actual Landing, Assessment, and Results captures saved for both desktop and mobile viewports |
| Public deployment | Deployment guide | Not deployed; no public URL claimed. Hosting account, repository, and domain setup remain user actions |
| Git history | Workspace metadata | No repository or remote was provided; no commit history fabricated |
