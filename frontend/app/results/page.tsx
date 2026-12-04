"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, RefreshCw, ShieldCheck } from "lucide-react";
import { useAssessment } from "@/lib/assessment-context";
import { ModelSnapshot } from "@/app/components/model-snapshot";

const targetLabels = { 0: "No Disease", 1: "Disease" } as const;

export default function ResultsPage() {
  const { assessment, clearAssessment } = useAssessment();
  if (!assessment) return <main className="page-shell content-page"><div className="empty-state"><span className="empty-symbol">?</span><h1>No result in this session</h1><p>Complete the assessment first. Results are held only in this browser tab and are not saved to a profile.</p><Link className="button button-primary" href="/assessment">Start an assessment <ArrowRight size={17} /></Link></div></main>;
  const { payload, result } = assessment;
  const classNumber = result.prediction;
  const classLabel = targetLabels[classNumber];
  const confidence = Math.round(result.probabilities[classNumber === 0 ? "no_disease" : "disease"] * 1000) / 10;
  const probabilityRows = [
    { label: "Class 0 · No Disease", value: result.probabilities.no_disease, selected: classNumber === 0 },
    { label: "Class 1 · Disease", value: result.probabilities.disease, selected: classNumber === 1 },
  ];
  return <main className="page-shell content-page results-page">
    <Link href="/assessment" className="back-link"><ArrowLeft size={16} /> Back to assessment</Link>
    <div className="result-header"><div className="eyebrow"><span className="status-dot" /> YOUR EXAMPLE IS READY</div><h1>Model output</h1><p>The saved classifier returned a source dataset label for your example.</p></div>
    <section className="result-panel" aria-live="polite"><div className="result-panel-top"><span>DATASET CLASSIFICATION</span><span className="result-chip">Educational output</span></div><div className="result-value-row"><div><small>MODEL OUTPUT · CLASS {classNumber}</small><h2>{classLabel}</h2><p>Source dataset target label: “{classLabel}” (class {classNumber}).</p></div><div className="result-orb"><ShieldCheck size={30} /></div></div>
      <div className="probability-block"><div className="probability-heading"><div><b>Saved model class probabilities</b><p>Output from this classifier for this input; not an estimate of personal health risk.</p></div><span>SUM 100%</span></div>{probabilityRows.map((row) => <div className="probability-row" key={row.label} aria-label={`${row.label}: ${(row.value * 100).toFixed(1)} percent`}><div className="probability-label"><span>{row.label}</span><b>{(row.value * 100).toFixed(1)}%</b></div><div className="probability-track" role="img" aria-label={`${(row.value * 100).toFixed(1)} percent`}><span className={row.selected ? "probability-fill probability-fill-selected" : "probability-fill"} style={{ width: `${row.value * 100}%` }} /></div></div>)}<p className="probability-confidence">The classifier selected class {classNumber} ({classLabel}) with a model output of {confidence.toFixed(1)}% for that class. Model probabilities are not clinically calibrated.</p></div>
      <div className="result-panel-note"><ShieldCheck size={17} /><span>The notebook defines target 0 as “No Disease” and target 1 as “Disease.” These names describe the source dataset labels only. This is not a diagnosis, health status determination, or personal risk assessment.</span></div></section>
    <div className="result-detail-grid"><section className="detail-card"><div className="detail-card-head"><div><span className="eyebrow">INPUT REVIEW</span><h3>Your submitted example</h3></div><span>{Object.keys(payload).length} fields</span></div><dl className="review-grid">
      <div><dt>Age</dt><dd>{payload.age} years</dd></div><div><dt>Gender category</dt><dd>{payload.gender === "female" ? "Female" : "Male"}</dd></div><div><dt>Height</dt><dd>{payload.height_cm} cm</dd></div><div><dt>Weight</dt><dd>{payload.weight_kg} kg</dd></div><div><dt>Blood pressure</dt><dd>{payload.systolic_mmhg}/{payload.diastolic_mmhg} mmHg</dd></div><div><dt>Cholesterol</dt><dd>{payload.cholesterol.replaceAll("_", " ")}</dd></div><div><dt>Glucose</dt><dd>{payload.glucose.replaceAll("_", " ")}</dd></div><div><dt>Smoking</dt><dd>{payload.smoking ? "Yes" : "No"}</dd></div><div><dt>Alcohol consumption</dt><dd>{payload.alcohol_consumption ? "Yes" : "No"}</dd></div><div><dt>Physically active</dt><dd>{payload.physically_active ? "Yes" : "No"}</dd></div>
    </dl></section><aside className="detail-card result-limits"><span className="aside-kicker">IMPORTANT CONTEXT</span><h3>Not a medical conclusion.</h3><p>This educational model learned from a particular public dataset. Its test-set performance does not guarantee performance for a person or population.</p><p>Do not use this result for diagnosis, reassurance, or treatment decisions. Speak with a qualified health professional about health concerns.</p><Link href="/methodology" className="text-link">Review the model limitations <ArrowRight size={15} /></Link></aside></div>
    <section className="result-model-section"><div><span className="eyebrow">MODEL-LEVEL CONTEXT</span><h2>How the saved model performed on its holdout</h2><p>These aggregate test metrics describe a held-out dataset sample. They are not properties of your example or proof of clinical performance.</p></div><ModelSnapshot /></section>
    <div className="result-actions"><Link className="button button-primary" href="/assessment" onClick={clearAssessment}><RefreshCw size={16} /> Try another example</Link><Link className="button button-outline" href="/methodology">View methodology</Link></div>
    <p className="result-disclaimer">{result.disclaimer}</p>
  </main>;
}
