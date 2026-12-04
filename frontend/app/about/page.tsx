import Link from "next/link";
import { ArrowRight, BookOpen, HeartPulse, ShieldCheck } from "lucide-react";

export const metadata = { title: "About | CardioCheck" };

export default function AboutPage() {
  return <main className="page-shell content-page about-page">
    <div className="page-intro"><div className="eyebrow">ABOUT CARDIOCHECK</div><h1>A learning project, built to be clear.</h1><p>CardioCheck demonstrates how a saved machine-learning classifier can be connected to a web experience—with its source labels, evaluation context, and limitations visible.</p></div>
    <section className="about-grid"><article className="about-card"><span className="about-icon"><BookOpen /></span><h2>What it is</h2><p>A full-stack educational demonstration. A Next.js interface sends a validated, hypothetical example to a FastAPI service, which returns the saved classifier’s source dataset label and class probability outputs.</p></article><article className="about-card"><span className="about-icon"><HeartPulse /></span><h2>What it is not</h2><p>It is not a medical device, diagnostic tool, personal risk calculator, or substitute for professional care. The dataset labels and internal holdout results have not been clinically validated.</p></article><article className="about-card"><span className="about-icon"><ShieldCheck /></span><h2>Privacy and responsible use</h2><p>Use hypothetical or de-identified examples only. The application does not save assessments to a user account or database. Hosting providers may retain operational logs.</p></article></section>
    <section className="about-note"><h2>Explore the work</h2><p>Read the model methodology and evaluation, or step through the example interface.</p><div><Link className="button button-outline" href="/methodology">Read methodology <ArrowRight size={16} /></Link><Link className="button button-primary" href="/assessment">Try the demo <ArrowRight size={16} /></Link></div></section>
  </main>;
}
