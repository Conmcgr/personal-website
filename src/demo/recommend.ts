/**
 * Deterministic start/sit logic for the Sunday War Room demo.
 *
 * This mirrors the spirit of the fantasy-football agent's lineup optimizer
 * (projected value adjusted for injury risk and matchup quality), but it is a
 * fixed, self-contained illustration. It never calls a model or touches live
 * league data, and every player name is invented.
 */

export interface PlayerInput {
  name: string;
  position: "RB" | "WR";
  team: string;
  projectedPoints: number;
  /** 0 = fully healthy, 1 = out. Questionable ≈ 0.5. */
  injuryRisk: number;
  /** 1 to 10, higher is a better matchup. */
  matchupGrade: number;
}

export interface Recommendation {
  starter: PlayerInput;
  benched: PlayerInput;
  starterScore: number;
  benchedScore: number;
  /** True when the adjusted scores are exactly even: no defensible winner. */
  tied: boolean;
  reasons: string[];
}

const INJURY_PENALTY = 0.35;
const MATCHUP_BONUS = 0.4;

export function adjustedScore(player: PlayerInput): number {
  const injuryAdjusted = player.projectedPoints * (1 - INJURY_PENALTY * player.injuryRisk);
  return round(injuryAdjusted + MATCHUP_BONUS * (player.matchupGrade - 5));
}

export function recommend(a: PlayerInput, b: PlayerInput): Recommendation {
  const aScore = adjustedScore(a);
  const bScore = adjustedScore(b);
  const starter = aScore >= bScore ? a : b;
  const benched = aScore >= bScore ? b : a;

  const reasons: string[] = [];
  const diff = Math.abs(aScore - bScore);
  const tied = diff === 0;

  if (tied) {
    reasons.push(
      `${a.name} and ${b.name} both grade out at ${aScore} adjusted points.`,
    );
  } else {
    reasons.push(
      `${starter.name} grades out at ${starter === a ? aScore : bScore} ` +
        `adjusted points against ${benched.name}'s ${
          benched === a ? aScore : bScore
        }.`,
    );

    const projEdge = starter.projectedPoints - benched.projectedPoints;
    if (projEdge > 0) {
      reasons.push(
        `${starter.name} has a ${round(projEdge)}-point raw projection edge.`,
      );
    } else if (projEdge < 0) {
      reasons.push(
        `${starter.name} trails by ${round(-projEdge)} points on raw ` +
          `projection but makes it up on context.`,
      );
    } else {
      reasons.push("Raw projections are tied, so context decides it.");
    }

    if (benched.injuryRisk > 0 && starter.injuryRisk === 0) {
      reasons.push(
        `${benched.name}'s injury status carries a ${Math.round(
          benched.injuryRisk * INJURY_PENALTY * 100,
        )}% haircut on projected points; ${starter.name} is fully healthy.`,
      );
    } else if (starter.injuryRisk > 0) {
      reasons.push(
        `Even after a ${Math.round(
          starter.injuryRisk * INJURY_PENALTY * 100,
        )}% injury discount, ${starter.name} still grades higher.`,
      );
    }
  }

  const gradeEdge = a.matchupGrade - b.matchupGrade;
  if (gradeEdge !== 0) {
    const better = gradeEdge > 0 ? a : b;
    const worse = gradeEdge > 0 ? b : a;
    reasons.push(
      `Matchup grades: ${better.name} ${better.matchupGrade}/10 vs ` +
        `${worse.name} ${worse.matchupGrade}/10, worth ${round(
          MATCHUP_BONUS * Math.abs(gradeEdge),
        )} points.`,
    );
  }

  if (tied) {
    reasons.push(
      "Adjusted scores are exactly even. There is no defensible call; " +
        "pick whoever you trust more.",
    );
  } else if (diff < 1.5) {
    reasons.push("The margin is thin, within a couple of plays either way.");
  }

  return {
    starter,
    benched,
    starterScore: starter === a ? aScore : bScore,
    benchedScore: benched === a ? aScore : bScore,
    tied,
    reasons,
  };
}

function round(n: number): number {
  // Inputs only ever differ in exact tenths, but floating-point error can
  // leave a true value like 16.35 stored as 16.349999999999998. A small
  // epsilon scaled by magnitude keeps mathematically equal scores rounding
  // to the same tenth.
  return Math.round((n + Math.abs(n) * 1e-12) * 10) / 10;
}
