"use client";

import { useState } from "react";

export const FEEDBACK_FORM_EMBED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdj92vaNfYLfkl75lb4vUiTnAuPbMPUq22UKpZq_YFyiA8MoA/viewform?embedded=true";

export function FeedbackFormEmbed() {
  const [isOpen, setIsOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  function toggleForm() {
    if (isOpen) setLoaded(false);
    setIsOpen((current) => !current);
  }

  return (
    <div className="feedback-form-control">
      <button
        className="button button-primary feedback-form-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="feedback-form-panel"
        onClick={toggleForm}
      >
        {isOpen ? "Close feedback form" : "Open Feedback"}
      </button>
      <div
        id="feedback-form-panel"
        className="feedback-form-shell"
        aria-busy={isOpen && !loaded}
        hidden={!isOpen}
      >
        {isOpen && (
          <>
            {!loaded && <p className="feedback-form-loading" aria-live="polite">Loading feedback form…</p>}
            <iframe
              className="feedback-form-frame"
              src={FEEDBACK_FORM_EMBED_URL}
              title="CardioCheck user feedback form"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setLoaded(true)}
            />
          </>
        )}
      </div>
    </div>
  );
}
