import { Activity, HeartPulse, ShieldCheck } from "lucide-react";

export const metadata = { title: "About | CardioCheck" };

const sections = [
  {
    number: "01",
    title: "What is CardioCheck?",
    copy: "CardioCheck offers a guided way to review a few cardiovascular measurements and lifestyle details.",
    icon: HeartPulse,
  },
  {
    number: "02",
    title: "How it works",
    copy: "Answer a few short questions, check your information, and request your result.",
    icon: Activity,
  },
  {
    number: "03",
    title: "Understanding your result",
    copy: "Your result shows the category returned for the information you entered. It summarizes this assessment.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Who can use it",
    copy: "CardioCheck is designed for adults who want a simple way to explore information related to heart health.",
    icon: HeartPulse,
  },
  {
    number: "05",
    title: "Limitations",
    copy: "The assessment uses only the information you enter and cannot account for your complete health history.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <main className="page-shell content-page about-page product-about">
      <div className="page-intro">
        <div className="eyebrow">ABOUT CARDIOCHECK</div>
        <h1>Heart health, made easier to explore.</h1>
        <p>
          CardioCheck guides you through a few questions and presents a clear result.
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

    </main>
  );
}
