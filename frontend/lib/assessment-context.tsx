"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { AssessmentPayload, PredictionResult } from "@/lib/api";

type AssessmentState = { payload: AssessmentPayload; result: PredictionResult } | null;
type AssessmentContextValue = { assessment: AssessmentState; setAssessment: (value: AssessmentState) => void; clearAssessment: () => void };
const AssessmentContext = createContext<AssessmentContextValue | null>(null);

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [assessment, setAssessment] = useState<AssessmentState>(null);
  const value = useMemo(() => ({ assessment, setAssessment, clearAssessment: () => setAssessment(null) }), [assessment]);
  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>;
}

export function useAssessment() {
  const value = useContext(AssessmentContext);
  if (!value) throw new Error("useAssessment must be used inside AssessmentProvider");
  return value;
}
