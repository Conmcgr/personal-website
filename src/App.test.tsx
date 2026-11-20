import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("home page", () => {
  it("renders intro, education, experience and contact", () => {
    render(<App />);
    expect(
      screen.getByText(/Hi, I'm Connor/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Education" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Experience" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "connor.q.mcgraw@gmail.com" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Palantir")).toBeInTheDocument();
    expect(screen.getByText("AWS")).toBeInTheDocument();
    expect(screen.getByText("Pear VC")).toBeInTheDocument();
  });

  it("keeps fantasy football and any stance slogan off the homepage", () => {
    render(<App />);
    expect(document.body.textContent).not.toMatch(/fantasy|football/i);
    expect(document.body.textContent).not.toMatch(
      /software that makes calls/i,
    );
  });

  it("never mentions People Tracker", () => {
    render(<App />);
    expect(document.body.textContent).not.toMatch(/people tracker/i);
  });

  it("uses no em dashes in visible copy", () => {
    render(<App />);
    expect(document.body.textContent).not.toMatch(/\u2014|\u2013/);
  });

  it("links to the projects page from nav with Home marked current", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Connor McGraw", level: 1 }),
    ).toBeInTheDocument();
    const projectsLink = screen.getByRole("link", { name: "Projects" });
    expect(projectsLink).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });
});
