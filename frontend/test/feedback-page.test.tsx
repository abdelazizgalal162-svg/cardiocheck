import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FeedbackPage from "@/app/feedback/page";
import { FEEDBACK_FORM_EMBED_URL } from "@/app/feedback/feedback-form-embed";

describe("feedback page", () => {
  it("keeps the Google Form unloaded until requested and preserves the external fallback", () => {
    render(<FeedbackPage />);

    expect(screen.queryByTitle("CardioCheck user feedback form")).not.toBeInTheDocument();
    expect(document.getElementById("feedback-form-panel")).toBeInTheDocument();
    expect(document.getElementById("feedback-form-panel")).toHaveAttribute("hidden");
    expect(screen.getByRole("button", { name: "Open Feedback" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: /open form in a new tab/i })).toHaveAttribute(
      "href",
      "https://docs.google.com/forms/d/e/1FAIpQLSdj92vaNfYLfkl75lb4vUiTnAuPbMPUq22UKpZq_YFyiA8MoA/viewform",
    );
    expect(screen.getByText(/do not include personal medical information/i)).toBeInTheDocument();
    expect(screen.getByText(/collected through Google Forms/i)).toBeInTheDocument();
  });

  it("opens the embedded form on demand and lets the user close it", () => {
    render(<FeedbackPage />);

    fireEvent.click(screen.getByRole("button", { name: "Open Feedback" }));
    expect(document.getElementById("feedback-form-panel")).not.toHaveAttribute("hidden");
    const frame = screen.getByTitle("CardioCheck user feedback form");
    expect(frame).toHaveAttribute("src", FEEDBACK_FORM_EMBED_URL);
    expect(screen.getByText("Loading feedback form…")).toBeInTheDocument();

    fireEvent.load(frame);
    expect(screen.queryByText("Loading feedback form…")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close feedback form" }));
    expect(screen.queryByTitle("CardioCheck user feedback form")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open Feedback" })).toHaveAttribute("aria-expanded", "false");
  });
});
