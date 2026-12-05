import Link from "next/link";
import { ArrowLeft, ExternalLink, MessageCircle } from "lucide-react";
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
        <h1>Help us improve CardioCheck.</h1>
        <p>Tell us about your CardioCheck experience using our feedback form.</p>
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
          Responses are submitted and stored through Google Forms under the form owner’s
          account. See Google’s{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>.
        </p>
      </section>
    </main>
  );
}
