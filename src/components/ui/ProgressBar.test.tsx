import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar", () => {
  it("exposes progress to assistive technology", () => {
    render(<ProgressBar label="Course progress" value={2} max={4} />);
    const bar = screen.getByRole("progressbar", { name: "Course progress" });
    expect(bar).toHaveAttribute("aria-valuenow", "2");
    expect(bar).toHaveAttribute("aria-valuetext", "50%");
  });

  it("clamps values outside the range", () => {
    render(<ProgressBar label="Progress" value={10} max={4} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "100%");
  });
});
