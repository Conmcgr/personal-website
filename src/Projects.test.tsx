import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Projects from "./Projects";

describe("projects page", () => {
  it("lists four projects with their repository links and a plain title", () => {
    render(<Projects />);
    expect(
      screen.getByRole("heading", { name: "Projects", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Fantasy Football Agent" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tech Intelligence" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Transformer from Scratch" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "LZW Compressor" }),
    ).toBeInTheDocument();
    const repositoryLinks = screen.getAllByRole("link", { name: "Repository" });
    expect(repositoryLinks.map((link) => link.getAttribute("href"))).toEqual([
      "https://github.com/Conmcgr/espn-ff-assistant",
      "https://github.com/Conmcgr/news-app",
      "https://github.com/Conmcgr/transformer",
      "https://github.com/Conmcgr/lzw-compressor",
    ]);
    expect(document.body.textContent).not.toMatch(
      /Two things I've built|Both live on GitHub|people tracker/i,
    );
    expect(document.querySelector('a[href$=".pdf"]')).toBeNull();
  });

  it("links back to the home page from the header", () => {
    render(<Projects />);
    const link = screen.getByRole("link", { name: "Connor McGraw" });
    expect(link).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("renders the Gemini-written descriptions", () => {
    render(<Projects />);
    for (const copy of [
      /A tool for my ESPN fantasy league that suggests lineup and waiver moves/,
      /I loaded 14 seasons of our league's history and over 5,700 transactions/,
      /Every Sunday, a GitHub Actions job pulls posts from Hacker News/,
      /A Vision Transformer implemented in PyTorch with custom forward and backward passes/,
      /A command-line LZW encoder and decoder written in C\./,
    ]) {
      expect(screen.getByText(copy)).toBeInTheDocument();
    }
  });

  it("shows an image for every project instead of the old demo", () => {
    render(<Projects />);
    const images = screen.getAllByRole("img");
    expect(images.map((img) => img.getAttribute("src"))).toEqual([
      "/projects/fantasy-football-agent.png",
      "/projects/tech-intelligence.png",
      "/projects/transformer.png",
      "/projects/lzw.png",
    ]);
    for (const img of images) {
      expect(img.getAttribute("alt")).not.toBe("");
    }
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(document.body.textContent).not.toMatch(/Start Jordan Hale/);
  });

  it("uses no em dashes in visible copy", () => {
    render(<Projects />);
    expect(document.body.textContent).not.toMatch(/\u2014|\u2013/);
  });
});
