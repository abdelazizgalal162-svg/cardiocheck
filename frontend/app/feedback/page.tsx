import Link from "next/link";
import { ArrowLeft, ExternalLink, MessageCircle, ShieldCheck } from "lucide-react";
import { FeedbackFormEmbed } from "./feedback-form-embed";

export const metadata = { title: "Feedback | CardioCheck" };

export default function FeedbackPage() {
  return (
    <main className="page-shell content-page feedback-page">
      <Link href="/" className="back-link">
        <ArrowLeft size={16} /> Home
      </Link>
      <section className="feedback-card">
        <span className="feedback-icon"><MessageCircle size={24} /></span>
        <div className="eyebrow">FEEDBACK &amp; CONTACT</div>
        <h1>Help make the learning experience clearer.</h1>
        <p>
          Share a bug, suggestion, or general feedback. The form opens only when you choose
          Open Feedback. Your response is collected through Google Forms and is not stored by
          CardioCheck.
        </p>
        <div className="feedback-note">
          <ShieldCheck size={19} />
          <span>Do not include personal medical information or details that could identify you.</span>
        </div>
        <FeedbackFormEmbed />
        <a
          className="button button-outline feedback-fallback"
          href="https://docs.google.com/forms/d/e/1FAIpQLSdj92vaNfYLfkl75lb4vUiTnAuPbMPUq22UKpZq_YFyiA8MoA/viewform"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open form in a new tab <ExternalLink size={16} />
        </a>
        <p className="feedback-privacy">
          Google Forms handles response submission and storage under the form owner’s Google
          account. See Google’s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
        </p>
      </section>
    </main>
  );
}
