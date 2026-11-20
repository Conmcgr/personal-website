import { describe, expect, it } from "vitest";
import { adjustedScore, recommend, type PlayerInput } from "./recommend";

const hale: PlayerInput = {
  name: "Jordan Hale",
  position: "RB",
  team: "Fictional City Kings",
  projectedPoints: 14.5,
  injuryRisk: 0,
  matchupGrade: 6,
};

const vale: PlayerInput = {
  name: "Marcus Vale",
  position: "WR",
  team: "Fictional Harbor Argonauts",
  projectedPoints: 13.0,
  injuryRisk: 0,
  matchupGrade: 5,
};

describe("adjustedScore", () => {
  it("rewards projections, discounts injuries, adjusts for matchup", () => {
    // 14.5 * 1.0 + 0.4 * (6 - 5) = 14.9
    expect(adjustedScore(hale)).toBeCloseTo(14.9);
    const hurt = adjustedScore({ ...hale, injuryRisk: 0.5 });
    expect(hurt).toBeCloseTo(12.4);
    const badMatchup = adjustedScore({ ...hale, matchupGrade: 2 });
    expect(badMatchup).toBeCloseTo(14.5 + 0.4 * -3);
  });
});

describe("recommend", () => {
  it("starts the higher-adjusted player in the base scenario", () => {
    const r = recommend(hale, vale);
    expect(r.starter.name).toBe("Jordan Hale");
    expect(r.benched.name).toBe("Marcus Vale");
    expect(r.reasons.some((x) => x.includes("projection edge"))).toBe(true);
  });

  it("flips the call when Vale's projection is raised", () => {
    const r = recommend(hale, { ...vale, projectedPoints: 17 });
    expect(r.starter.name).toBe("Marcus Vale");
  });

  it("flips the call when Hale is questionable", () => {
    const r = recommend({ ...hale, injuryRisk: 0.5 }, vale);
    expect(r.starter.name).toBe("Marcus Vale");
    expect(r.reasons.some((x) => x.includes("injury"))).toBe(true);
  });

  it("flags thin margins", () => {
    const r = recommend(hale, { ...vale, projectedPoints: 14.4 });
    expect(r.reasons.some((x) => x.includes("thin"))).toBe(true);
    expect(r.tied).toBe(false);
  });

  it("reports exact ties as tied with no winner framing", () => {
    const r = recommend(hale, { ...vale, projectedPoints: 14.9 });
    expect(r.tied).toBe(true);
    expect(
      r.reasons.some((x) => x.includes("no defensible call")),
    ).toBe(true);
    expect(r.reasons.every((x) => !x.includes("trails"))).toBe(true);
    expect(r.reasons.every((x) => !x.includes("thin"))).toBe(true);
  });

  it("is deterministic — same inputs, same output", () => {
    expect(recommend(hale, vale)).toEqual(recommend(hale, vale));
  });
});
