import Link from "next/link";
import { ArrowRight, HeartPulse, ShieldCheck } from "lucide-react";

const steps = [
  { number: "01", title: "Enter your information", copy: "Share a few details about your measurements and lifestyle." },
  { number: "02", title: "Review your information", copy: "Check your answers before requesting a result." },
  { number: "03", title: "See your result", copy: "View the category returned for your assessment." },
];

export default function Home() {
  return (
    <main className="product-home">
      <section className="home-hero page-shell">
        <div className="home-copy">
          <div className="eyebrow"><span className="status-dot" /> CARDIOCHECK</div>
          <h1>A clearer picture of your heart health in about a minute.</h1>
          <p className="home-lede">
            Complete a short, guided assessment using a few health measurements and lifestyle details.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/assessment">
              Start Assessment <ArrowRight size={17} />
            </Link>
            <Link className="button button-quiet" href="/about">
              Learn About CardioCheck <ArrowRight size={17} />
            </Link>
          </div>
  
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
          <span className="eyebrow">YOUR RESULT</span>
          <h2 id="what-youll-see-title">A clear result from your assessment.</h2>
        </div>
        <p>
          CardioCheck returns a category based on the information you enter, with a
          clear summary of your answers.
        </p>
      </section>


    </main>
  );
}
