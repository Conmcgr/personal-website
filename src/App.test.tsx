import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("renders hero, projects, about and contact", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /software that makes calls/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Fantasy Football Agent")).toBeInTheDocument();
    expect(screen.getByText("Tech Intelligence")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "About" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "connor.q.mcgraw@gmail.com" }),
    ).toBeInTheDocument();
  });

  it("never mentions People Tracker", () => {
    render(<App />);
    expect(document.body.textContent).not.toMatch(/people tracker/i);
  });

  it("demo starts Hale and flips to Vale when Hale is questionable", async () => {
    render(<App />);
    expect(screen.getByText(/Start Jordan Hale/)).toBeInTheDocument();
    const boxes = screen.getAllByRole("checkbox", {
      name: /listed as questionable/i,
    });
    await userEvent.click(boxes[0]);
    expect(screen.getByText(/Start Marcus Vale/)).toBeInTheDocument();
  });

  it("shows a neutral verdict on exact ties, never naming a starter", async () => {
    render(<App />);
    const proj = screen.getAllByLabelText(/projected points/i)[1];
    await userEvent.clear(proj);
    await userEvent.type(proj, "14.9");
    expect(screen.getByText("Too close to call")).toBeInTheDocument();
    expect(screen.queryByText(/Start (Jordan|Marcus)/)).not.toBeInTheDocument();
    expect(screen.getByText(/no defensible call/i)).toBeInTheDocument();
  });

  it("rejects projected points outside 0–40", async () => {
    render(<App />);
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
});
