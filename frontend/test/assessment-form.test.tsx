import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AssessmentForm } from "@/app/components/assessment-form";
import { AssessmentProvider } from "@/lib/assessment-context";
import { createPrediction } from "@/lib/api";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/api", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/api")>();
  return { ...original, createPrediction: vi.fn() };
});

function renderForm() {
  return render(<AssessmentProvider><AssessmentForm /></AssessmentProvider>);
}

async function fillRequiredFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^Age/), "50");
  await user.selectOptions(screen.getByLabelText("Gender category"), "female");
  await user.type(screen.getByLabelText(/^Height/), "170");
  await user.type(screen.getByLabelText(/^Weight/), "70");
  await user.click(screen.getByRole("button", { name: /Continue/ }));
  await user.type(screen.getByLabelText(/^Systolic/), "120");
  await user.type(screen.getByLabelText(/^Diastolic/), "80");
  await user.selectOptions(screen.getByLabelText("Cholesterol"), "normal");
  await user.selectOptions(screen.getByLabelText("Glucose"), "normal");
  await user.click(screen.getByRole("button", { name: /Continue/ }));
  await user.selectOptions(screen.getByLabelText("Smoking"), "no");
  await user.selectOptions(screen.getByLabelText("Alcohol consumption"), "no");
  await user.selectOptions(screen.getByLabelText("Physically active"), "yes");
  await user.click(screen.getByRole("button", { name: /Continue/ }));
  expect(screen.getByRole("heading", { name: "Review your example" })).toBeInTheDocument();
}

describe("assessment workflow", () => {
  beforeEach(() => { push.mockReset(); vi.mocked(createPrediction).mockReset(); });

  it("starts the four-step form without prefilled health values", () => {
    renderForm();
    expect(screen.getByRole("heading", { name: "Basic information" })).toBeInTheDocument();
    expect(screen.getByText("STEP 01 OF 04")).toBeInTheDocument();
    expect(screen.getByLabelText(/^Age/)).toHaveValue(null);
  });

  it("shows inline blood pressure validation and does not call the API", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText(/^Age/), "50");
    await user.selectOptions(screen.getByLabelText("Gender category"), "female");
    await user.type(screen.getByLabelText(/^Height/), "170");
    await user.type(screen.getByLabelText(/^Weight/), "70");
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    await user.clear(screen.getByLabelText(/^Systolic/));
    await user.type(screen.getByLabelText(/^Systolic/), "75");
    await user.clear(screen.getByLabelText(/^Diastolic/));
    await user.type(screen.getByLabelText(/^Diastolic/), "80");
    await user.selectOptions(screen.getByLabelText("Cholesterol"), "normal");
    await user.selectOptions(screen.getByLabelText("Glucose"), "normal");
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    expect(screen.getByRole("alert")).toHaveTextContent(/systolic pressure must be greater/i);
    expect(createPrediction).not.toHaveBeenCalled();
  });

  it("submits the shared API contract and navigates to results", async () => {
    const user = userEvent.setup();
    vi.mocked(createPrediction).mockResolvedValue({
      prediction: 1, label: "dataset_class_1", probabilities: { no_disease: 0.2, disease: 0.8 }, model_name: "HistGradientBoosting (tuned)", disclaimer: "Educational only.",
    });
    renderForm();
    await fillRequiredFields(user);
    await user.click(screen.getByRole("button", { name: /Get model output/ }));
    await waitFor(() => expect(push).toHaveBeenCalledWith("/results"));
    expect(createPrediction).toHaveBeenCalledWith(expect.objectContaining({
      age: 50, gender: "female", height_cm: 170, weight_kg: 70,
      systolic_mmhg: 120, diastolic_mmhg: 80, physically_active: true,
    }));
  });

  it("prevents repeated submission while the API request is pending", async () => {
    const user = userEvent.setup();
    let finishRequest!: (value: Awaited<ReturnType<typeof createPrediction>>) => void;
    vi.mocked(createPrediction).mockReturnValue(new Promise((resolve) => { finishRequest = resolve; }));
    renderForm();
    await fillRequiredFields(user);
    await user.click(screen.getByRole("button", { name: /Get model output/ }));
    expect(screen.getByRole("button", { name: /Processing/ })).toBeDisabled();
    finishRequest({ prediction: 0, label: "dataset_class_0", probabilities: { no_disease: 0.7, disease: 0.3 }, model_name: "HistGradientBoosting (tuned)", disclaimer: "Educational only." });
    await waitFor(() => expect(push).toHaveBeenCalledWith("/results"));
  });

  it("shows an API error and allows the user to retry", async () => {
    const user = userEvent.setup();
    vi.mocked(createPrediction).mockRejectedValue(new Error("Service is temporarily unavailable."));
    renderForm();
    await fillRequiredFields(user);
    await user.click(screen.getByRole("button", { name: /Get model output/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Service is temporarily unavailable.");
    expect(screen.getByRole("button", { name: /Get model output/ })).toBeEnabled();
  });
});
