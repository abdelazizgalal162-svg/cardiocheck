import { ArrowLeft, MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Feedback | CardioCheck" };

export default function FeedbackPage() {
  return <main className="page-shell content-page feedback-page"><Link href="/" className="back-link"><ArrowLeft size={16} /> Home</Link><section className="feedback-card"><span className="feedback-icon"><MessageCircle size={24} /></span><div className="eyebrow">FEEDBACK & CONTACT</div><h1>Help us make the learning experience clearer.</h1><p>CardioCheck does not currently have a feedback submission service or support inbox. This page does not collect or send information.</p><div className="feedback-note"><ShieldCheck size={19} /><span>We do not show a pretend submission form. No message is stored or transmitted from this page.</span></div><p className="feedback-project-note">For questions about this academic demonstration, contact the project team through the course or repository where you found it.</p></section></main>;
}
