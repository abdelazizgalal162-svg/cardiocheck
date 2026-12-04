# API reference

Base URL for local development: `http://localhost:8000`. OpenAPI and Swagger UI are generated at `/docs`; the schema is available at `/openapi.json`.

## `GET /health`

Returns HTTP 200 when the model bundle loaded:

```json
{"status":"ok","model_loaded":true}
```

## `GET /api/v1/model-info`

Returns the selected model name, artifact version, exact feature list/order, target, age unit, sample count, verified holdout metrics, intended use, and clinical status. Metrics are dataset holdout results and are not personal risk estimates.

## `POST /api/v1/predict`

Request body:

```json
{
  "age": 50,
  "gender": "female",
  "height_cm": 170,
  "weight_kg": 70,
  "systolic_mmhg": 120,
  "diastolic_mmhg": 80,
  "cholesterol": "normal",
  "glucose": "normal",
  "smoking": false,
  "alcohol_consumption": false,
  "physically_active": true
}
```

Categorical values: `gender` is `female|male`; cholesterol/glucose are `normal|above_normal|well_above_normal`; lifestyle fields are booleans. Numeric bounds are represented in the OpenAPI schema and enforced by Pydantic. Systolic pressure must be greater than diastolic pressure. Unknown fields are rejected.

Response body:

```json
{
  "prediction": 0,
  "label": "dataset_class_0",
  "probabilities": {
    "no_disease": 0.7719376754293472,
    "disease": 0.22806232457065276
  },
  "model_name": "HistGradientBoosting (tuned)",
  "disclaimer": "Educational model output only. This is not a diagnosis, clinical risk estimate, or substitute for professional medical advice."
}
```

This is the actual response for the sample request above. The probability values come from the saved estimator's `predict_proba()` output and are associated with its verified class order. They describe this dataset-trained model output only; they are not calibrated clinical risks or medical advice. The website maps dataset class 0 to “No Disease” and class 1 to “Disease,” as documented by the original notebook.

## Errors

Invalid/missing/extra fields return HTTP 422 with `error.code=validation_error` and field details. Unexpected inference failure returns HTTP 500 with a generic message and `inference_failed` code; details are not returned to clients.
