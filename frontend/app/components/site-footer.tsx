import Link from "next/link";
import { Activity, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <span className="brand-mark"><Activity size={19} /></span>
            <span>
              cardio<span className="brand-check">check</span>
              <small>CARDIOVASCULAR HEALTH INFORMATION</small>
            </span>
          </Link>
          <p>Clear information for exploring cardiovascular measurements.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <b>Explore</b>
          <Link href="/assessment">Assessment</Link>
          <Link href="/about">About</Link>
          <Link href="/feedback">Feedback</Link>
        </nav>
        <div className="footer-disclaimer">
          <ShieldCheck size={19} />
          <p>Informational use only. CardioCheck is not a diagnosis or a personal risk estimate.</p>
        </div>
      </div>
      <div className="page-shell footer-bottom">
        <span>© 2026 CardioCheck</span>
        <span>Use hypothetical or de-identified examples</span>
      </div>
    </footer>
  );
}
