import { AssessmentForm } from "@/app/components/assessment-form";

export const metadata = { title: "Health assessment | CardioCheck" };

export default function AssessmentPage() {
  return <main className="page-shell content-page assessment-page">
    <div className="page-intro"><div className="eyebrow"><span className="status-dot" /> EDUCATIONAL MODEL EXPLORER</div><h1>A short, thoughtful assessment.</h1><p>Enter a hypothetical or de-identified example to see how the dataset classifier responds.</p></div>
    <div className="assessment-layout"><AssessmentForm /><aside className="assessment-aside"><div className="aside-card aside-safety"><span className="aside-icon"><span>i</span></span><h2>Before you begin</h2><p>This is a learning exercise. Do not enter personal health information or use the output to make health decisions.</p></div><div className="aside-card"><span className="aside-kicker">YOUR PRIVACY</span><h3>Nothing to sign up for.</h3><p>We do not save assessment details to a database or account. Values remain in this browser session only to show the result.</p></div><div className="aside-card"><span className="aside-kicker">THE RESULT</span><h3>A dataset class label.</h3><p>The output reflects patterns in one public dataset. It is not a diagnosis or a percentage of your personal risk.</p></div></aside></div>
  </main>;
}
