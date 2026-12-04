"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, LoaderCircle, LockKeyhole } from "lucide-react";
import { createPrediction, type AssessmentPayload } from "@/lib/api";
import { useAssessment } from "@/lib/assessment-context";

type FormValues = {
  age: string; gender: string; height: string; weight: string;
  systolic: string; diastolic: string; cholesterol: string; glucose: string;
  smoking: string; alcohol: string; active: string;
};
const emptyValues: FormValues = { age: "", gender: "", height: "", weight: "", systolic: "", diastolic: "", cholesterol: "", glucose: "", smoking: "", alcohol: "", active: "" };

function NumberField({ id, label, unit, value, onChange, min, max, step = 1, description }: {
  id: string; label: string; unit: string; value: string; onChange: (value: string) => void;
  min: number; max: number; step?: number; description?: string;
}) {
  return <div className="form-field"><label htmlFor={id}>{label}<span className="unit-label">{unit}</span></label><input id={id} type="number" inputMode="decimal" required min={min} max={max} step={step} value={value} onChange={(event) => onChange(event.target.value)} aria-describedby={description ? `${id}-hint` : undefined} />{description && <small id={`${id}-hint`} className="field-hint">{description}</small>}</div>;
}

function SelectField({ id, label, value, onChange, options }: {
  id: string; label: string; value: string; onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return <div className="form-field"><label htmlFor={id}>{label}</label><select id={id} required value={value} onChange={(event) => onChange(event.target.value)}><option value="" disabled>Select one</option>{options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select></div>;
}

export function AssessmentForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [pressureError, setPressureError] = useState("");
  const { setAssessment } = useAssessment();
  const router = useRouter();
  const update = (key: keyof FormValues, value: string) => setValues((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setPressureError("");
    if (Number(values.systolic) <= Number(values.diastolic)) {
      setPressureError("Systolic pressure must be greater than diastolic pressure.");
      document.getElementById("systolic")?.focus();
      return;
    }
    const payload: AssessmentPayload = {
      age: Number(values.age), gender: values.gender as AssessmentPayload["gender"],
      height_cm: Number(values.height), weight_kg: Number(values.weight),
      systolic_mmhg: Number(values.systolic), diastolic_mmhg: Number(values.diastolic),
      cholesterol: values.cholesterol as AssessmentPayload["cholesterol"],
      glucose: values.glucose as AssessmentPayload["glucose"],
      smoking: values.smoking === "yes", alcohol_consumption: values.alcohol === "yes",
      physically_active: values.active === "yes",
    };
    setIsPending(true);
    try {
      const result = await createPrediction(payload);
      setAssessment({ payload, result });
      router.push("/results");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not complete that request. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return <form className="assessment-form" onSubmit={handleSubmit}>
    <section className="form-section"><div className="form-section-heading"><span className="section-index">01</span><div><h2>Personal information</h2><p>Basic details used by the source dataset.</p></div></div><div className="field-grid field-grid-three">
      <NumberField id="age" label="Age" unit="years" min={18} max={100} value={values.age} onChange={(value) => update("age", value)} />
      <SelectField id="gender" label="Gender category" value={values.gender} onChange={(value) => update("gender", value)} options={[{ value: "female", label: "Female" }, { value: "male", label: "Male" }]} />
      <NumberField id="height" label="Height" unit="cm" min={120} max={220} value={values.height} onChange={(value) => update("height", value)} />
      <NumberField id="weight" label="Weight" unit="kg" min={30} max={200} step={0.1} value={values.weight} onChange={(value) => update("weight", value)} />
    </div></section>
    <section className="form-section"><div className="form-section-heading"><span className="section-index">02</span><div><h2>Blood pressure</h2><p>Enter values in millimetres of mercury.</p></div></div><div className="field-grid field-grid-two">
      <NumberField id="systolic" label="Systolic" unit="mmHg" min={70} max={250} value={values.systolic} onChange={(value) => update("systolic", value)} description="The upper number in a blood pressure reading." />
      <NumberField id="diastolic" label="Diastolic" unit="mmHg" min={40} max={200} value={values.diastolic} onChange={(value) => update("diastolic", value)} description="The lower number in a blood pressure reading." />
    </div>{pressureError && <p className="field-error" role="alert">{pressureError}</p>}</section>
    <section className="form-section"><div className="form-section-heading"><span className="section-index">03</span><div><h2>Health indicators</h2><p>Choose the category shown in your example data.</p></div></div><div className="field-grid field-grid-two">
      <SelectField id="cholesterol" label="Cholesterol" value={values.cholesterol} onChange={(value) => update("cholesterol", value)} options={[{ value: "normal", label: "Normal" }, { value: "above_normal", label: "Above normal" }, { value: "well_above_normal", label: "Well above normal" }]} />
      <SelectField id="glucose" label="Glucose" value={values.glucose} onChange={(value) => update("glucose", value)} options={[{ value: "normal", label: "Normal" }, { value: "above_normal", label: "Above normal" }, { value: "well_above_normal", label: "Well above normal" }]} />
      <SelectField id="smoking" label="Smoking" value={values.smoking} onChange={(value) => update("smoking", value)} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
      <SelectField id="alcohol" label="Alcohol consumption" value={values.alcohol} onChange={(value) => update("alcohol", value)} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
      <SelectField id="active" label="Physically active" value={values.active} onChange={(value) => update("active", value)} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
    </div></section>
    {error && <div className="form-error" role="alert"><b>We couldn’t complete the assessment.</b><span>{error}</span><button type="button" onClick={() => setError("")}>Dismiss</button></div>}
    <div className="form-submit-row"><p><LockKeyhole size={15} /> Your example is only kept in this tab to show the result.</p><button className="button button-primary submit-button" type="submit" disabled={isPending}>{isPending ? <><LoaderCircle className="spin" size={17} /> Processing…</> : <>Review result <ArrowRight size={17} /></>}</button></div>
    <p className="form-bottom-note"><Check size={15} /> You’ll be able to review the values you submitted before interpreting the class label.</p>
  </form>;
}
