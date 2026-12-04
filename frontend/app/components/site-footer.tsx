import Link from "next/link";
import { Activity, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return <footer className="site-footer"><div className="page-shell footer-main">
    <div className="footer-brand"><Link href="/" className="brand"><span className="brand-mark"><Activity size={19} /></span><span>cardio<span className="brand-check">check</span><small>INTELLIGENT CARDIOVASCULAR INSIGHTS</small></span></Link><p>A clear window into a machine-learning exercise.</p></div>
    <div className="footer-links"><b>Explore</b><Link href="/assessment">Assessment</Link><Link href="/methodology">Methodology</Link><Link href="/about">About</Link><Link href="/feedback">Feedback</Link></div>
    <div className="footer-disclaimer"><ShieldCheck size={19} /><p>Educational demonstration only. Not clinically validated and not intended for medical use.</p></div>
  </div><div className="page-shell footer-bottom"><span>© 2026 CardioCheck · Educational project</span><span>Privacy-minded · no assessment history</span></div></footer>;
}
