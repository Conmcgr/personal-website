import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "./Projects";

describe("projects page", () => {
  it("lists both projects with repository links", () => {
    render(<Projects />);
    expect(
      screen.getByRole("heading", { name: "Fantasy Football Agent" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tech Intelligence" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "Repository" }),
    ).toHaveLength(2);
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

  it("demo starts Hale and flips to Vale when Hale is questionable", async () => {
    render(<Projects />);
    expect(screen.getByText(/Start Jordan Hale/)).toBeInTheDocument();
    const boxes = screen.getAllByRole("checkbox", {
      name: /listed as questionable/i,
    });
    await userEvent.click(boxes[0]);
    expect(screen.getByText(/Start Marcus Vale/)).toBeInTheDocument();
  });

  it("shows a neutral verdict on exact ties, never naming a starter", async () => {
    render(<Projects />);
    const proj = screen.getAllByLabelText(/projected points/i)[1];
    await userEvent.clear(proj);
    await userEvent.type(proj, "14.9");
    expect(screen.getByText("Too close to call")).toBeInTheDocument();
    expect(
      screen.queryByText(/Start (Jordan|Marcus)/),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/no defensible call/i)).toBeInTheDocument();
  });

  it("rejects projected points outside 0-40", async () => {
    render(<Projects />);
    const proj = screen.getAllByLabelText(/projected points/i)[0];
    await userEvent.clear(proj);
    await userEvent.type(proj, "99");
    // "9" is accepted, "99" is out of range and ignored.
    expect(proj).toHaveValue(9);
    await userEvent.clear(proj);
    await userEvent.type(proj, "17");
    expect(proj).toHaveValue(17);
    expect(screen.getByText(/Start Jordan Hale/)).toBeInTheDocument();
  });

  it("uses no em dashes in visible copy", () => {
    render(<Projects />);
    expect(document.body.textContent).not.toMatch(/\u2014|\u2013/);
  });
});
