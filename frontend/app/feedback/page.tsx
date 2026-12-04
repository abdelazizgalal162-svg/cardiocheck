import { ArrowLeft, ExternalLink, MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Feedback | CardioCheck" };

export default function FeedbackPage() {
  return <main className="page-shell content-page feedback-page"><Link href="/" className="back-link"><ArrowLeft size={16} /> Home</Link><section className="feedback-card"><span className="feedback-icon"><MessageCircle size={24} /></span><div className="eyebrow">FEEDBACK & CONTACT</div><h1>Help make the learning experience clearer.</h1><p>This application does not collect or send feedback. To share a suggestion, you can open the project’s GitHub issue page. GitHub will handle the submission; CardioCheck will not receive or store your message.</p><div className="feedback-note"><ShieldCheck size={19} /><span>Use hypothetical examples only. Do not include personal health information in a public issue.</span></div><a className="button button-primary feedback-link" href="https://github.com/abdelazizgalal162-svg/cardiocheck/issues/new?title=CardioCheck%20feedback" target="_blank" rel="noreferrer">Open feedback issue <ExternalLink size={16} /></a></section></main>;
}
