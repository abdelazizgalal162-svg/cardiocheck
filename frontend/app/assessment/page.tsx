import { AssessmentForm } from "@/app/components/assessment-form";

export const metadata = { title: "Assessment | CardioCheck" };

export default function AssessmentPage() {
  return (
    <main className="page-shell content-page assessment-page">
      <div className="page-intro">
        <div className="eyebrow"><span className="status-dot" /> CARDIOCHECK ASSESSMENT</div>
        <h1>A clear, step-by-step assessment.</h1>
        <p>
          Use a hypothetical or de-identified example to see how CardioCheck categorizes
          the information. The result is not an individual risk estimate.
        </p>
      </div>
      <div className="assessment-layout">
        <AssessmentForm />
        <aside className="assessment-aside" aria-label="About this assessment">
          <div className="aside-card aside-safety">
            <span className="aside-icon" aria-hidden="true"><span>i</span></span>
            <h2>Before you begin</h2>
            <p>
              This is for information only. Do not enter personal health details or use
              the result to make healthcare decisions.
            </p>
          </div>
          <div className="aside-card">
            <span className="aside-kicker">YOUR INFORMATION</span>
            <h3>Sent only when you request a result.</h3>
            <p>
              The assessment is sent to the CardioCheck service after you choose Get
              model output. The app does not keep an account or assessment history;
              hosting providers may retain operational logs.
            </p>
          </div>
          <div className="aside-card">
            <span className="aside-kicker">YOUR RESULT</span>
            <h3>A category from the tool’s source data.</h3>
            <p>
              It does not establish your health status or predict your personal
              cardiovascular risk.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
