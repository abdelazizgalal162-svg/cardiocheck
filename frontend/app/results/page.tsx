"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, RefreshCw, ShieldCheck } from "lucide-react";
import { useAssessment } from "@/lib/assessment-context";

export default function ResultsPage() {
  const { assessment, clearAssessment } = useAssessment();
  if (!assessment) return <main className="page-shell content-page"><div className="empty-state"><span className="empty-symbol">?</span><h1>No result in this session</h1><p>Complete the assessment first. Results are held only in this browser tab and are not saved to a profile.</p><Link className="button button-primary" href="/assessment">Start an assessment <ArrowRight size={17} /></Link></div></main>;
  const { payload, result } = assessment;
  const classNumber = result.prediction;
  return <main className="page-shell content-page results-page">
    <Link href="/assessment" className="back-link"><ArrowLeft size={16} /> Back to assessment</Link>
    <div className="result-header"><div className="eyebrow"><span className="status-dot" /> YOUR EXAMPLE IS READY</div><h1>Model output</h1><p>The classifier returned a label for the example you submitted.</p></div>
    <section className="result-panel" aria-live="polite"><div className="result-panel-top"><span>DATASET CLASSIFICATION</span><span className="result-chip">Educational output</span></div><div className="result-value-row"><div><small>MODEL OUTPUT</small><h2>Dataset class {classNumber}</h2><p>The model placed this input in the dataset’s class {classNumber} category.</p></div><div className="result-orb"><ShieldCheck size={30} /></div></div><div className="result-panel-note"><ShieldCheck size={17} /><span>This is a label produced by a machine-learning model. It does not say whether a person has a disease or their actual cardiovascular risk.</span></div></section>
    <div className="result-detail-grid"><section className="detail-card"><div className="detail-card-head"><div><span className="eyebrow">INPUT REVIEW</span><h3>Your submitted example</h3></div><span>{Object.keys(payload).length} fields</span></div><dl className="review-grid">
      <div><dt>Age</dt><dd>{payload.age} years</dd></div><div><dt>Gender category</dt><dd>{payload.gender === "female" ? "Female" : "Male"}</dd></div><div><dt>Height</dt><dd>{payload.height_cm} cm</dd></div><div><dt>Weight</dt><dd>{payload.weight_kg} kg</dd></div><div><dt>Blood pressure</dt><dd>{payload.systolic_mmhg}/{payload.diastolic_mmhg} mmHg</dd></div><div><dt>Cholesterol</dt><dd>{payload.cholesterol.replaceAll("_", " ")}</dd></div><div><dt>Glucose</dt><dd>{payload.glucose.replaceAll("_", " ")}</dd></div><div><dt>Smoking</dt><dd>{payload.smoking ? "Yes" : "No"}</dd></div><div><dt>Alcohol consumption</dt><dd>{payload.alcohol_consumption ? "Yes" : "No"}</dd></div><div><dt>Physically active</dt><dd>{payload.physically_active ? "Yes" : "No"}</dd></div>
    </dl></section><aside className="detail-card result-limits"><span className="aside-kicker">IMPORTANT CONTEXT</span><h3>Not a medical conclusion.</h3><p>This educational model learned from a particular public dataset. Its test-set performance does not guarantee performance for a person or population.</p><p>Do not use this result for diagnosis, reassurance, or treatment decisions. Speak with a qualified health professional about health concerns.</p><Link href="/methodology" className="text-link">Review the model limitations <ArrowRight size={15} /></Link></aside></div>
    <div className="result-actions"><Link className="button button-primary" href="/assessment" onClick={clearAssessment}><RefreshCw size={16} /> Try another example</Link><Link className="button button-outline" href="/methodology">How this model works</Link></div>
    <p className="result-disclaimer">{result.disclaimer}</p>
  </main>;
}
