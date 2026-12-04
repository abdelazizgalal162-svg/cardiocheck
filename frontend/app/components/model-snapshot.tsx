"use client";

import { useEffect, useState } from "react";
import { getModelInfo, type ModelInfo } from "@/lib/api";

const metrics: { key: keyof ModelInfo["test_metrics"]; label: string }[] = [
  { key: "test_roc_auc", label: "ROC–AUC" },
  { key: "test_accuracy", label: "Accuracy" },
  { key: "test_precision", label: "Precision" },
  { key: "test_recall", label: "Recall" },
];

export function ModelSnapshot() {
  const [data, setData] = useState<ModelInfo | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { getModelInfo().then(setData).catch(() => setFailed(true)); }, []);
  return <div className="metric-panel" aria-live="polite">
    {data ? <>
      <div className="metric-panel-top"><span><span className="live-dot" /> VERIFIED HOLDOUT SNAPSHOT</span><span>n = {data.test_samples.toLocaleString()}</span></div>
      <div className="metric-grid">{metrics.map((metric) => <div className="metric-tile" key={metric.key}><strong>{(data.test_metrics[metric.key] * 100).toFixed(1)}<small>%</small></strong><span>{metric.label}</span></div>)}</div>
      <div className="metric-panel-foot"><b>{data.model_name}</b><span>One stratified internal holdout · not a clinical validation</span></div>
    </> : <div className="metric-unavailable"><span className="live-dot" />{failed ? "Evaluation summary unavailable while the API is offline." : "Loading verified evaluation summary…"}</div>}
  </div>;
}
