import Link from "next/link";
import { Activity, ArrowRight, Check, ChevronRight, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { ModelSnapshot } from "@/app/components/model-snapshot";

const steps = [
  { n: "01", title: "Enter a sample", copy: "Use a hypothetical or de-identified example. Nothing is saved to an account." },
  { n: "02", title: "See the model output", copy: "The service applies the same feature order and preprocessing used during model training." },
  { n: "03", title: "Understand the limits", copy: "Review a dataset class label, evaluation context, and clear responsible-use guidance." },
];

export default function Home() {
  return <main>
    <section className="hero-section page-shell">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> A transparent ML learning experience</div>
        <h1>Make sense of the model.<br /><span>Keep people first.</span></h1>
        <p className="hero-lede">Explore how a machine-learning model reads a small set of health measurements and maps them to a label from its source dataset.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/assessment">Start an assessment <ArrowRight size={17} /></Link>
          <Link className="button button-quiet" href="/methodology">Explore the methodology <ChevronRight size={17} /></Link>
        </div>
        <div className="hero-note"><ShieldCheck size={16} /> Educational only · not a diagnosis or individual risk estimate</div>
      </div>
      <div className="preview-wrap" aria-label="Illustrative preview of CardioCheck's interface">
        <div className="preview-glow" />
        <div className="preview-card">
          <div className="preview-top"><span className="brand-mark small"><HeartPulse size={18} /></span><div><b>CardioCheck</b><small>Assessment preview</small></div><span className="preview-tag">Example</span></div>
          <div className="preview-heading"><div><small>MODEL OUTPUT</small><h2>Dataset class 1</h2></div><div className="class-glyph"><Activity size={23} /></div></div>
          <div className="preview-divider" />
          <div className="preview-inputs"><span>Submitted example</span><b>11 fields reviewed <Check size={15} /></b></div>
          <div className="preview-bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="preview-foot"><ShieldCheck size={16} /><span>Class label only. No medical risk percentage.</span></div>
          <div className="preview-watermark">ILLUSTRATIVE UI · NOT A PREDICTION</div>
        </div>
        <div className="floating-note"><span className="note-icon"><Sparkles size={16} /></span><span><b>Built for clarity</b><small>Transparent by design</small></span></div>
      </div>
    </section>
    <section className="trust-strip page-shell" aria-label="Product principles">
      <div><ShieldCheck /><span><b>Responsible by design</b><small>No diagnosis claims or risk scores</small></span></div>
      <div><Activity /><span><b>Model transparency</b><small>Methodology and evaluation are open</small></span></div>
      <div><HeartPulse /><span><b>Privacy-minded</b><small>Assessment values are not persisted</small></span></div>
    </section>
    <section className="section page-shell" id="how-it-works">
      <div className="section-heading"><div className="eyebrow">A simple learning flow</div><h2>From sample to understanding.</h2><p>A lightweight way to explore how this specific classifier behaves.</p></div>
      <div className="steps-grid">{steps.map((step) => <article className="step-card" key={step.n}><span className="step-number">{step.n}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div>
    </section>
    <section className="metrics-band page-shell">
      <div className="metrics-intro"><div className="eyebrow eyebrow-light">Measured, not promised</div><h2>One holdout.<br />Clear context.</h2><p>These are dataset test metrics from one held-out sample. They do not establish clinical performance or individual health risk.</p><Link href="/methodology" className="text-link text-link-light">See the evaluation <ArrowRight size={16} /></Link></div>
      <ModelSnapshot />
    </section>
    <section className="closing-cta page-shell"><div><div className="eyebrow">Curious about the workflow?</div><h2>Try a sample assessment.</h2><p>Use a hypothetical or de-identified example to explore the interface.</p></div><Link className="button button-primary" href="/assessment">Go to assessment <ArrowRight size={17} /></Link></section>
    <section className="safety-bar page-shell"><ShieldCheck size={20} /><p><b>CardioCheck is an educational ML demonstration.</b> Its output is not a diagnosis, a measure of your health, or a prediction of future disease. Do not use it for health decisions.</p></section>
  </main>;
}
