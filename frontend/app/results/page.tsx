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
          <p>Complete the assessment to view your result.</p>
          <Link className="button button-primary" href="/assessment">
            Start Assessment <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  const { payload, result } = assessment;
  const classNumber = result.prediction;
  const classLabel = targetLabels[classNumber];
  const probabilityRows = [
    { label: "No Disease", value: result.probabilities.no_disease, selected: classNumber === 0 },
    { label: "Disease", value: result.probabilities.disease, selected: classNumber === 1 },
  ];

  return (
    <main className="page-shell content-page results-page">
      <Link href="/assessment" className="back-link">
        <ArrowLeft size={16} /> Back to assessment
      </Link>
      <div className="result-header">
        <div className="eyebrow"><span className="status-dot" /> YOUR RESULT</div>
        <h1>Your CardioCheck result</h1>
        <p>Here is the category returned for the information you entered.</p>
      </div>

      <section className="result-panel" aria-live="polite">
        <div className="result-panel-top">
          <span>RESULT CATEGORY</span>
          <span className="result-chip">Based on your answers</span>
        </div>
        <div className="result-value-row">
          <div>
            <small>ASSESSMENT CATEGORY</small>
            <h2>{classLabel}</h2>
            <p>This category is an informational result, not a medical diagnosis.</p>
          </div>
          <div className="result-orb" aria-hidden="true"><ShieldCheck size={30} /></div>
        </div>

        <div className="probability-block">
          <div className="probability-heading">
            <div>
              <b>Category breakdown</b>
              <p>These percentages show the assessment output for each category, not your chance of developing heart disease.</p>
            </div>
            <span>SUM 100%</span>
          </div>
          {probabilityRows.map((row) => (
            <div
              className="probability-row"
              key={row.label}
              aria-label={row.label + ": " + (row.value * 100).toFixed(1) + " percent"}
            >
              <div className="probability-label">
                <span>{row.label}</span>
                <b>{(row.value * 100).toFixed(1)}%</b>
              </div>
              <div
                className="probability-track"
                role="img"
                aria-label={(row.value * 100).toFixed(1) + " percent"}
              >
                <span
                  className={row.selected ? "probability-fill probability-fill-selected" : "probability-fill"}
                  style={{ width: row.value * 100 + "%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="result-detail-grid result-detail-single">
        <section className="detail-card">
          <div className="detail-card-head">
            <div>
              <span className="eyebrow">ANSWER REVIEW</span>
              <h3>Your submitted answers</h3>
            </div>
            <span>{Object.keys(payload).length} answers</span>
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
      </div>

      <div className="result-actions">
        <Link className="button button-primary" href="/assessment" onClick={clearAssessment}>
          <RefreshCw size={16} /> Start another assessment
        </Link>
      </div>
    </main>
  );
}
