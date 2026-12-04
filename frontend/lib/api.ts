export type AssessmentPayload = {
  age: number;
  gender: "female" | "male";
  height_cm: number;
  weight_kg: number;
  systolic_mmhg: number;
  diastolic_mmhg: number;
  cholesterol: "normal" | "above_normal" | "well_above_normal";
  glucose: "normal" | "above_normal" | "well_above_normal";
  smoking: boolean;
  alcohol_consumption: boolean;
  physically_active: boolean;
};

export type PredictionResult = {
  prediction: 0 | 1;
  label: "dataset_class_0" | "dataset_class_1";
  probabilities: { no_disease: number; disease: number };
  model_name: string;
  disclaimer: string;
};

export type ModelInfo = {
  model_name: string;
  artifact_version: number;
  feature_count: number;
  features: string[];
  target: string;
  age_unit: string;
  test_samples: number;
  test_metrics: Record<"test_accuracy" | "test_precision" | "test_recall" | "test_f1" | "test_roc_auc", number>;
  intended_use: string;
  clinical_status: string;
};

type ApiErrorBody = { error?: { message?: string; details?: { field: string; message: string }[] }; detail?: string | { message?: string } };

const configuredApiBase = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/$/, "");
const apiBase = configuredApiBase || (process.env.NODE_ENV === "development" ? "http://localhost:8000" : "");

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!apiBase) {
    throw new Error("The CardioCheck service is not configured for this deployment.");
  }
  let response: Response;
  try {
    response = await fetch(`${apiBase}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
      cache: "no-store",
    });
  } catch {
    throw new Error("We could not reach the CardioCheck service. Check that the API is running and try again.");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as ApiErrorBody;
    const message = body.error?.details?.[0]?.message || body.error?.message || (typeof body.detail === "object" ? body.detail.message : body.detail) || "The request could not be completed.";
    throw new Error(message);
  }
  return response.json() as Promise<T>;
}

export const createPrediction = (payload: AssessmentPayload) => apiRequest<PredictionResult>("/api/v1/predict", { method: "POST", body: JSON.stringify(payload) });
export const getModelInfo = () => apiRequest<ModelInfo>("/api/v1/model-info");
