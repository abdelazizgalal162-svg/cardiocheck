"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, LockKeyhole } from "lucide-react";
import { createPrediction, type AssessmentPayload } from "@/lib/api";
import { useAssessment } from "@/lib/assessment-context";

type FormValues = {
  age: string;
  gender: string;
  height: string;
  weight: string;
  systolic: string;
  diastolic: string;
  cholesterol: string;
  glucose: string;
  smoking: string;
  alcohol: string;
  active: string;
};

const emptyValues: FormValues = {
  age: "",
  gender: "",
  height: "",
  weight: "",
  systolic: "",
  diastolic: "",
  cholesterol: "",
  glucose: "",
  smoking: "",
  alcohol: "",
  active: "",
};

const steps = [
  "Basic information",
  "Health measurements",
  "Health information & lifestyle",
  "Review",
];

function NumberField({
  id,
  label,
  unit,
  value,
  onChange,
  min,
  max,
  step = 1,
  description,
  error,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  step?: number;
  description?: string;
  error?: string;
}) {
  const describedBy = [
    description ? `${id}-hint` : "",
    error ? `${id}-error` : "",
  ].filter(Boolean).join(" ") || undefined;

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}<span className="unit-label">{unit}</span>
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        required
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
      />
      {description && <small id={`${id}-hint`} className="field-hint">{description}</small>}
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} required value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="" disabled>Select one</option>
        {options.map((option) => (
          <option value={option.value} key={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}

function StepSection({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="form-section">
      <div className="form-section-heading">
        <span className="section-index">{index}</span>
        <div><h2>{title}</h2><p>{description}</p></div>
      </div>
      {children}
    </section>
  );
}

export function AssessmentForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [pressureError, setPressureError] = useState("");
  const { setAssessment } = useAssessment();
  const router = useRouter();

  const update = (key: keyof FormValues, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPressureError("");

    if (step < 3) {
      if (step === 1 && Number(values.systolic) <= Number(values.diastolic)) {
        setPressureError("Systolic pressure must be greater than diastolic pressure.");
        document.getElementById("systolic")?.focus();
        return;
      }
      setStep((current) => current + 1);
      return;
    }

    const payload: AssessmentPayload = {
      age: Number(values.age),
      gender: values.gender as AssessmentPayload["gender"],
      height_cm: Number(values.height),
      weight_kg: Number(values.weight),
      systolic_mmhg: Number(values.systolic),
      diastolic_mmhg: Number(values.diastolic),
      cholesterol: values.cholesterol as AssessmentPayload["cholesterol"],
      glucose: values.glucose as AssessmentPayload["glucose"],
      smoking: values.smoking === "yes",
      alcohol_consumption: values.alcohol === "yes",
      physically_active: values.active === "yes",
    };

    setIsPending(true);
    try {
      const result = await createPrediction(payload);
      setAssessment({ payload, result });
      router.push("/results");
    } catch (cause) {
      setError(cause instanceof Error
        ? cause.message
        : "We could not complete that request. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form className="assessment-form" onSubmit={handleSubmit}>
      <div className="wizard-progress" role="group" aria-label={`Step ${step + 1} of 4`}>
        <div className="wizard-progress-top">
          <span>STEP {String(step + 1).padStart(2, "0")} OF 04</span>
          <b>{steps[step]}</b>
        </div>
        <div className="wizard-track" aria-hidden="true">
          {steps.map((label, index) => (
            <span
              key={label}
              className={index <= step ? "wizard-segment wizard-segment-active" : "wizard-segment"}
            />
          ))}
        </div>
        <ol className="wizard-step-labels">
          {steps.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? "step" : undefined}
              className={index === step ? "wizard-step-current" : ""}
            >
              {label}
            </li>
          ))}
        </ol>
      </div>

      {step === 0 && (
        <StepSection
          index="01"
          title="Basic information"
          description="Start with age and gender category."
        >
          <div className="field-grid field-grid-two">
            <NumberField
              id="age"
              label="Age"
              unit="years"
              min={18}
              max={100}
              value={values.age}
              onChange={(value) => update("age", value)}
            />
            <SelectField
              id="gender"
              label="Gender category"
              value={values.gender}
              onChange={(value) => update("gender", value)}
              options={[
                { value: "female", label: "Female" },
                { value: "male", label: "Male" },
              ]}
            />
          </div>
        </StepSection>
      )}

      {step === 1 && (
        <StepSection
          index="02"
          title="Health measurements"
          description="Enter the measurements from your example."
        >
          <div className="field-grid field-grid-two">
            <NumberField
              id="height"
              label="Height"
              unit="cm"
              min={120}
              max={220}
              value={values.height}
              onChange={(value) => update("height", value)}
            />
            <NumberField
              id="weight"
              label="Weight"
              unit="kg"
              min={30}
              max={200}
              step={0.1}
              value={values.weight}
              onChange={(value) => update("weight", value)}
            />
            <NumberField
              id="systolic"
              label="Systolic"
              unit="mmHg"
              min={70}
              max={250}
              value={values.systolic}
              onChange={(value) => {
                update("systolic", value);
                setPressureError("");
              }}
              description="The upper number in a blood pressure reading."
              error={pressureError}
            />
            <NumberField
              id="diastolic"
              label="Diastolic"
              unit="mmHg"
              min={40}
              max={200}
              value={values.diastolic}
              onChange={(value) => {
                update("diastolic", value);
                setPressureError("");
              }}
              description="The lower number in a blood pressure reading."
            />
          </div>
        </StepSection>
      )}

      {step === 2 && (
        <StepSection
          index="03"
          title="Health information & lifestyle"
          description="Choose the categories represented by your example."
        >
          <div className="field-grid field-grid-two">
            <SelectField
              id="cholesterol"
              label="Cholesterol"
              value={values.cholesterol}
              onChange={(value) => update("cholesterol", value)}
              options={[
                { value: "normal", label: "Normal" },
                { value: "above_normal", label: "Above normal" },
                { value: "well_above_normal", label: "Well above normal" },
              ]}
            />
            <SelectField
              id="glucose"
              label="Glucose"
              value={values.glucose}
              onChange={(value) => update("glucose", value)}
              options={[
                { value: "normal", label: "Normal" },
                { value: "above_normal", label: "Above normal" },
                { value: "well_above_normal", label: "Well above normal" },
              ]}
            />
            <SelectField
              id="smoking"
              label="Smoking"
              value={values.smoking}
              onChange={(value) => update("smoking", value)}
              options={[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes" },
              ]}
            />
            <SelectField
              id="alcohol"
              label="Alcohol"
              value={values.alcohol}
              onChange={(value) => update("alcohol", value)}
              options={[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes" },
              ]}
            />
            <SelectField
              id="active"
              label="Physical activity"
              value={values.active}
              onChange={(value) => update("active", value)}
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ]}
            />
          </div>
        </StepSection>
      )}

      {step === 3 && (
        <StepSection
          index="04"
          title="Review your example"
          description="Check all 11 fields before requesting a result."
        >
          <dl className="wizard-review-grid">
            <div><dt>Age</dt><dd>{values.age} years</dd></div>
            <div><dt>Gender category</dt><dd>{values.gender}</dd></div>
            <div><dt>Height</dt><dd>{values.height} cm</dd></div>
            <div><dt>Weight</dt><dd>{values.weight} kg</dd></div>
            <div><dt>Systolic pressure</dt><dd>{values.systolic} mmHg</dd></div>
            <div><dt>Diastolic pressure</dt><dd>{values.diastolic} mmHg</dd></div>
            <div><dt>Cholesterol</dt><dd>{values.cholesterol.replaceAll("_", " ")}</dd></div>
            <div><dt>Glucose</dt><dd>{values.glucose.replaceAll("_", " ")}</dd></div>
            <div><dt>Smoking</dt><dd>{values.smoking}</dd></div>
            <div><dt>Alcohol</dt><dd>{values.alcohol}</dd></div>
            <div><dt>Physical activity</dt><dd>{values.active}</dd></div>
          </dl>
        </StepSection>
      )}

      {error && (
        <div className="form-error" role="alert">
          <b>We couldn’t complete the assessment.</b>
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>Dismiss</button>
        </div>
      )}

      <div className="form-submit-row wizard-actions">
        {step > 0
          ? (
            <button
              className="button button-outline"
              type="button"
              onClick={() => {
                setStep((current) => current - 1);
                setError("");
                setPressureError("");
              }}
            >
              <ArrowLeft size={16} /> Back
            </button>
          )
          : <p><LockKeyhole size={15} /> Use a hypothetical or de-identified example.</p>}
        <button className="button button-primary submit-button" type="submit" disabled={isPending}>
          {isPending
            ? <><LoaderCircle className="spin" size={17} /> Processing…</>
            : step === 3
              ? <>Get model output <ArrowRight size={17} /></>
              : <>Continue <ArrowRight size={17} /></>}
        </button>
      </div>
      {step === 3 && (
        <p className="form-bottom-note">
          <Check size={15} /> Your example is sent only after you choose Get model output.
        </p>
      )}
    </form>
  );
}
