import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Experience from "./Experience";

describe("experience page", () => {
  it("lists four short entries and marks itself in the nav", () => {
    render(<Experience />);
    expect(
      screen.getByRole("heading", { name: "Experience", level: 1 }),
    ).toBeInTheDocument();
    for (const place of [
      "Palantir",
      "AWS",
      "Perception and Learning Systems Lab, TTIC",
      "Pear VC",
    ]) {
      expect(screen.getByRole("heading", { name: place })).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("has no resume link, no People Tracker, and no em dashes", () => {
    render(<Experience />);
    expect(document.querySelector('a[href$=".pdf"]')).toBeNull();
    expect(document.body.textContent).not.toMatch(/resume|people tracker/i);
    expect(document.body.textContent).not.toMatch(/\u2014|\u2013/);
  });
});
