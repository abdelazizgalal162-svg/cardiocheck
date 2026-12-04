import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from backend.app.api.routes import router
from backend.app.services.model_service import load_model_state

logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))
logger = logging.getLogger("cardiocheck.api")


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.model_bundle, app.state.metrics = load_model_state()
    logger.info("Loaded CardioCheck model: %s", app.state.model_bundle["model_name"])
    yield


app = FastAPI(
    title="CardioCheck API",
    description="Educational cardiovascular dataset classification API. Not for medical use.",
    version="1.0.0",
    lifespan=lifespan,
    telemetry={"logs": False},
)

app_env = os.getenv("APP_ENV", "development").lower()
configured_origins = os.getenv("CORS_ORIGINS")
if app_env == "production" and not configured_origins:
    raise RuntimeError("CORS_ORIGINS must be configured in production.")
default_origins = "http://localhost:3000" if app_env != "production" else ""
origins = [origin.strip() for origin in (configured_origins or default_origins).split(",") if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
app.include_router(router, prefix="/api/v1")


@app.exception_handler(RequestValidationError)
async def validation_error_handler(request: Request, exc: RequestValidationError):
    details = [{
        "field": ".".join(str(part) for part in error["loc"] if part != "body"),
        "message": error["msg"],
        "type": error["type"],
    } for error in exc.errors()]
    return JSONResponse(status_code=422, content={"error": {
        "code": "validation_error",
        "message": "Check the highlighted assessment fields and try again.",
        "details": details,
    }})


@app.get("/health")
def health(request: Request):
    ready = hasattr(request.app.state, "model_bundle")
    return JSONResponse(status_code=200 if ready else 503, content={
        "status": "ok" if ready else "starting",
        "model_loaded": ready,
    })
