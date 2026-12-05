import { AssessmentForm } from "@/app/components/assessment-form";

export const metadata = { title: "Assessment | CardioCheck" };

export default function AssessmentPage() {
  return (
    <main className="page-shell content-page assessment-page">
      <div className="page-intro">
        <div className="eyebrow"><span className="status-dot" /> CARDIOCHECK ASSESSMENT</div>
        <h1>Your health assessment</h1>
        <p>Answer a few short questions about your measurements and lifestyle.</p>
      </div>
      <div className="assessment-layout">
        <AssessmentForm />
        <aside className="assessment-aside" aria-label="Before you begin">
          <div className="aside-card aside-safety">
            <span className="aside-icon" aria-hidden="true"><span>i</span></span>
            <h2>Before you begin</h2>
            <p>
              Your answers are sent to CardioCheck when you choose View result.
              Hosting providers may retain operational logs.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
