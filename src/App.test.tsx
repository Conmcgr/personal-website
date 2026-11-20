import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("home page", () => {
  it("renders the greeting, portrait, intro and social links", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Hi, I'm Connor.", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Connor McGraw" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/University of Chicago/),
    ).toBeInTheDocument();
    for (const name of ["GitHub", "LinkedIn", "Email"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
  });

  it("has no resume-shaped sections", () => {
    render(<App />);
    for (const name of ["Education", "Experience", "Contact"]) {
      expect(
        screen.queryByRole("heading", { name }),
      ).not.toBeInTheDocument();
    }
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

  it("links to the projects page from the header", () => {
    render(<App />);
    const projectsLink = screen.getByRole("link", { name: "Projects" });
    expect(projectsLink).toHaveAttribute("href", "/projects");
    const nameLink = screen.getByRole("link", { name: "Connor McGraw" });
    expect(nameLink).toHaveAttribute("href", "/");
  });
});
