import Link from "next/link";
import { ArrowRight, HeartPulse, ShieldCheck } from "lucide-react";

const steps = [
  { number: "01", title: "Enter your information", copy: "Use a hypothetical or de-identified example." },
  { number: "02", title: "Complete the assessment", copy: "Move through a few clear, guided steps." },
  { number: "03", title: "Understand the result", copy: "See the category returned for your example, with its limitations explained." },
];

export default function Home() {
  return (
    <main className="product-home">
      <section className="home-hero page-shell">
        <div className="home-copy">
          <div className="eyebrow"><span className="status-dot" /> CARDIOCHECK</div>
          <h1>Explore your cardiovascular profile in about a minute.</h1>
          <p className="home-lede">
            Enter a hypothetical or de-identified example to see how CardioCheck
            categorizes a set of cardiovascular measurements.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/assessment">
              Start assessment <ArrowRight size={17} />
            </Link>
            <Link className="button button-quiet" href="/about">
              Learn about CardioCheck <ArrowRight size={17} />
            </Link>
          </div>
          <p className="home-hero-note">
            <ShieldCheck size={16} />
            Informational only. This is not a diagnosis or an individual risk estimate.
          </p>
        </div>
        <div className="home-visual" role="img" aria-label="CardioCheck cardiovascular assessment illustration">
          <div className="home-visual-orbit" />
          <div className="home-visual-card">
            <span className="home-visual-icon"><HeartPulse size={54} strokeWidth={1.7} /></span>
            <span className="home-visual-kicker">A CLEARER VIEW</span>
            <strong>CardioCheck</strong>
            <span className="home-visual-copy">A guided way to explore health information</span>
            <span className="home-visual-line" aria-hidden="true" />
            <span className="home-visual-caption">Designed for clarity and careful use</span>
          </div>
          <span className="home-visual-badge"><ShieldCheck size={17} /> Information, with context</span>
        </div>
      </section>

      <section className="home-section page-shell" aria-labelledby="how-it-works-title">
        <div className="home-section-heading">
          <span className="eyebrow">THREE SIMPLE STEPS</span>
          <h2 id="how-it-works-title">How it works</h2>
        </div>
        <div className="home-steps">
          {steps.map((step) => (
            <article className="home-step-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-value page-shell" aria-labelledby="what-youll-see-title">
        <div>
          <span className="eyebrow">WHAT YOU’LL SEE</span>
          <h2 id="what-youll-see-title">A result with its limits made clear.</h2>
        </div>
        <p>
          CardioCheck returns a category label from its source data for the example
          you enter. It does not calculate your personal heart-disease risk or tell
          you your current health status.
        </p>
      </section>

      <section className="home-safety page-shell" aria-labelledby="important-note-title">
        <span className="home-safety-icon"><ShieldCheck size={22} /></span>
        <div>
          <span className="eyebrow">IMPORTANT NOTE</span>
          <h2 id="important-note-title">Information only—not medical advice.</h2>
          <p>
            CardioCheck is not a medical diagnosis or a substitute for advice from a
            qualified health professional. Do not use its output to make healthcare
            decisions.
          </p>
        </div>
      </section>
    </main>
  );
}
