import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ResultsPage from "@/app/results/page";
import { AssessmentProvider, useAssessment } from "@/lib/assessment-context";
import type { AssessmentPayload, PredictionResult } from "@/lib/api";

const payload: AssessmentPayload = {
  age: 50, gender: "female", height_cm: 170, weight_kg: 70, systolic_mmhg: 120, diastolic_mmhg: 80,
  cholesterol: "normal", glucose: "normal", smoking: false, alcohol_consumption: false, physically_active: true,
};

function ResultsFixture({ result }: { result: PredictionResult }) {
  const { setAssessment } = useAssessment();
  return <><button onClick={() => setAssessment({ payload, result })}>Load result</button><ResultsPage /></>;
}

describe("results presentation", () => {
  it.each([
    { prediction: 0 as const, label: "dataset_class_0" as const, probabilities: { no_disease: 0.73, disease: 0.27 }, expected: "No Disease", probability: "73.0%" },
    { prediction: 1 as const, label: "dataset_class_1" as const, probabilities: { no_disease: 0.18, disease: 0.82 }, expected: "Disease", probability: "82.0%" },
  ])("maps class $prediction and displays its returned probability", async ({ prediction, label, probabilities, expected, probability }) => {
    const result: PredictionResult = { prediction, label, probabilities, model_name: "HistGradientBoosting (tuned)", disclaimer: "Educational only." };
    render(<AssessmentProvider><ResultsFixture result={result} /></AssessmentProvider>);
    screen.getByRole("button", { name: "Load result" }).click();
    expect(await screen.findByRole("heading", { name: expected })).toBeInTheDocument();
    expect(screen.getByText(probability)).toBeInTheDocument();
    expect(screen.getByText(/not a diagnosis, health status determination, or personal risk assessment/i)).toBeInTheDocument();
  });
});
