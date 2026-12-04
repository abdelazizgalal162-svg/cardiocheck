"use client";

import { AssessmentProvider } from "@/lib/assessment-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <AssessmentProvider>{children}</AssessmentProvider>;
}
