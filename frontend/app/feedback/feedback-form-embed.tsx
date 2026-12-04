"use client";

import { useState } from "react";

export const FEEDBACK_FORM_EMBED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdj92vaNfYLfkl75lb4vUiTnAuPbMPUq22UKpZq_YFyiA8MoA/viewform?embedded=true";

export function FeedbackFormEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="feedback-form-shell" aria-busy={!loaded}>
      {!loaded && <p className="feedback-form-loading" aria-live="polite">Loading feedback form…</p>}
      <iframe
        className="feedback-form-frame"
        src={FEEDBACK_FORM_EMBED_URL}
        title="CardioCheck user feedback form"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

