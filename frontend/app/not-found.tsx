import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page-shell content-page">
      <div className="empty-state">
        <span className="empty-symbol" aria-hidden="true">404</span>
        <h1>That page isn’t here.</h1>
        <p>Use the navigation to return to CardioCheck.</p>
        <Link className="button button-primary" href="/">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </main>
  );
}
