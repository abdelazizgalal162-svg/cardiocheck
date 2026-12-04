import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FeedbackPage from "@/app/feedback/page";
import { FEEDBACK_FORM_EMBED_URL } from "@/app/feedback/feedback-form-embed";

describe("feedback page", () => {
  it("embeds the public Google Form and provides an external fallback", () => {
    render(<FeedbackPage />);

    const frame = screen.getByTitle("CardioCheck user feedback form");
    expect(frame).toHaveAttribute("src", FEEDBACK_FORM_EMBED_URL);
    expect(frame).toHaveAttribute("loading", "lazy");
    expect(screen.getByRole("link", { name: /open form in a new tab/i })).toHaveAttribute(
      "href",
      "https://docs.google.com/forms/d/e/1FAIpQLSdj92vaNfYLfkl75lb4vUiTnAuPbMPUq22UKpZq_YFyiA8MoA/viewform",
    );
    expect(screen.getByText(/do not include personal medical information/i)).toBeInTheDocument();
    expect(screen.getByText(/collected through Google Forms/i)).toBeInTheDocument();
  });

  it("announces loading until the embedded form finishes loading", () => {
    render(<FeedbackPage />);

    const frame = screen.getByTitle("CardioCheck user feedback form");
    expect(screen.getByText("Loading feedback form…")).toBeInTheDocument();
    fireEvent.load(frame);
    expect(screen.queryByText("Loading feedback form…")).not.toBeInTheDocument();
  });
});

