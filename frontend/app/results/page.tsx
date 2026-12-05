"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, RefreshCw, ShieldCheck } from "lucide-react";
import { useAssessment } from "@/lib/assessment-context";

const targetLabels = { 0: "No Disease", 1: "Disease" } as const;

export default function ResultsPage() {
  const { assessment, clearAssessment } = useAssessment();

  if (!assessment) {
    return (
      <main className="page-shell content-page">
        <div className="empty-state">
          <span className="empty-symbol" aria-hidden="true">—</span>
          <h1>No result yet</h1>
          <p>Complete the assessment to view the result for your example.</p>
          <Link className="button button-primary" href="/assessment">
            Start assessment <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  const { payload, result } = assessment;
  const classNumber = result.prediction;
  const classLabel = targetLabels[classNumber];
  const probabilityRows = [
    { label: "Class 0 · No Disease", value: result.probabilities.no_disease, selected: classNumber === 0 },
    { label: "Class 1 · Disease", value: result.probabilities.disease, selected: classNumber === 1 },
  ];

  return (
    <main className="page-shell content-page results-page">
      <Link href="/assessment" className="back-link">
        <ArrowLeft size={16} /> Back to assessment
      </Link>
      <div className="result-header">
        <div className="eyebrow"><span className="status-dot" /> RESULT FOR YOUR EXAMPLE</div>
        <h1>CardioCheck result</h1>
        <p>This is the category returned for the information you entered.</p>
      </div>

      <section className="result-panel" aria-live="polite">
        <div className="result-panel-top">
          <span>RESULT CATEGORY</span>
          <span className="result-chip">Informational output</span>
        </div>
        <div className="result-value-row">
          <div>
            <small>SOURCE DATA LABEL · CLASS {classNumber}</small>
            <h2>{classLabel}</h2>
            <p>
              This label comes from the tool’s source data. It does not establish your
              current health status or predict your personal risk.
            </p>
          </div>
          <div className="result-orb" aria-hidden="true"><ShieldCheck size={30} /></div>
        </div>

        <div className="probability-block">
          <div className="probability-heading">
            <div>
              <b>How the tool categorized this example</b>
              <p>These are model outputs, not a percentage chance of disease.</p>
            </div>
            <span>SUM 100%</span>
          </div>
          {probabilityRows.map((row) => (
            <div
              className="probability-row"
              key={row.label}
              aria-label={`${row.label}: ${(row.value * 100).toFixed(1)} percent`}
            >
              <div className="probability-label">
                <span>{row.label}</span>
                <b>{(row.value * 100).toFixed(1)}%</b>
              </div>
              <div
                className="probability-track"
                role="img"
                aria-label={`${(row.value * 100).toFixed(1)} percent`}
              >
                <span
                  className={row.selected ? "probability-fill probability-fill-selected" : "probability-fill"}
                  style={{ width: `${row.value * 100}%` }}
                />
              </div>
            </div>
          ))}
          <p className="probability-confidence">
            The returned percentages are not clinically calibrated and are not
            individual health-risk estimates.
          </p>
        </div>
        <div className="result-panel-note">
          <ShieldCheck size={17} />
          <span>
            Class 0 and class 1 are labels used by the source data. They are not a
            diagnosis, health-status determination, or personal risk assessment.
          </span>
        </div>
      </section>

      <div className="result-detail-grid">
        <section className="detail-card">
          <div className="detail-card-head">
            <div>
              <span className="eyebrow">INPUT REVIEW</span>
              <h3>Your submitted example</h3>
            </div>
            <span>{Object.keys(payload).length} fields</span>
          </div>
          <dl className="review-grid">
            <div><dt>Age</dt><dd>{payload.age} years</dd></div>
            <div><dt>Gender category</dt><dd>{payload.gender === "female" ? "Female" : "Male"}</dd></div>
            <div><dt>Height</dt><dd>{payload.height_cm} cm</dd></div>
            <div><dt>Weight</dt><dd>{payload.weight_kg} kg</dd></div>
            <div><dt>Blood pressure</dt><dd>{payload.systolic_mmhg}/{payload.diastolic_mmhg} mmHg</dd></div>
            <div><dt>Cholesterol</dt><dd>{payload.cholesterol.replaceAll("_", " ")}</dd></div>
            <div><dt>Glucose</dt><dd>{payload.glucose.replaceAll("_", " ")}</dd></div>
            <div><dt>Smoking</dt><dd>{payload.smoking ? "Yes" : "No"}</dd></div>
            <div><dt>Alcohol</dt><dd>{payload.alcohol_consumption ? "Yes" : "No"}</dd></div>
            <div><dt>Physical activity</dt><dd>{payload.physically_active ? "Yes" : "No"}</dd></div>
          </dl>
        </section>
        <aside className="detail-card result-limits">
          <span className="aside-kicker">IMPORTANT CONTEXT</span>
          <h3>Not a medical conclusion.</h3>
          <p>
            The category reflects patterns in the tool’s source data. It may not apply
            to you or to other people and does not predict future events.
          </p>
          <p>
            Do not use this output for diagnosis, reassurance, or treatment decisions.
            Speak with a qualified health professional about health concerns.
          </p>
        </aside>
      </div>

      <div className="result-actions">
        <Link className="button button-primary" href="/assessment" onClick={clearAssessment}>
          <RefreshCw size={16} /> Start another assessment
        </Link>
      </div>
      <p className="result-disclaimer">{result.disclaimer}</p>
    </main>
  );
}
