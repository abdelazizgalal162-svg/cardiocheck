import { Activity, HeartPulse, ShieldCheck } from "lucide-react";

export const metadata = { title: "About | CardioCheck" };

const sections = [
  {
    number: "01",
    title: "About CardioCheck",
    copy: "CardioCheck is an informational tool for exploring cardiovascular measurements. It turns an example you enter into a category label from its source data.",
    icon: HeartPulse,
  },
  {
    number: "02",
    title: "How it works",
    copy: "You enter a small set of measurements and health details. When you request a result, CardioCheck sends them to its service and displays the category returned for that example.",
    icon: Activity,
  },
  {
    number: "03",
    title: "Understanding your result",
    copy: "The result reflects a label used in the source data. It is not a finding about your current health, a prediction of future disease, or a personal cardiovascular risk estimate.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Who can use it",
    copy: "Adults can explore the interface with hypothetical or de-identified examples. It is not intended for people seeking diagnosis, reassurance, treatment guidance, or health decisions.",
    icon: HeartPulse,
  },
  {
    number: "05",
    title: "Limitations and medical disclaimer",
    copy: "This tool has not been clinically validated for medical use and may not represent people or settings beyond its source data. It is not a diagnosis or substitute for care. Speak with a qualified health professional about health concerns.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <main className="page-shell content-page about-page product-about">
      <div className="page-intro">
        <div className="eyebrow">ABOUT CARDIOCHECK</div>
        <h1>Clear information. Careful expectations.</h1>
        <p>
          See what CardioCheck does, what a result means, and where its limits are.
        </p>
      </div>
      <div className="about-sections">
        {sections.map(({ number, title, copy, icon: Icon }) => (
          <section className="about-section" key={number}>
            <span className="about-section-number">{number}</span>
            <span className="about-section-icon"><Icon size={21} aria-hidden="true" /></span>
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
          </section>
        ))}
      </div>
      <section className="about-privacy">
        <span className="eyebrow">YOUR INFORMATION</span>
        <h2>Use examples, not personal health details.</h2>
        <p>
          Assessment details are sent to the CardioCheck service only when you request
          a result. The app does not maintain a user account or assessment history.
          Hosting providers may retain operational logs.
        </p>
      </section>
    </main>
  );
}
