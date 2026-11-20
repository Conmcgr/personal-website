import { useMemo, useState } from "react";
import { recommend, type PlayerInput } from "./recommend";

const BASE_A: PlayerInput = {
  name: "Jordan Hale",
  position: "RB",
  team: "Fictional City Kings",
  projectedPoints: 14.5,
  injuryRisk: 0,
  matchupGrade: 6,
};

const BASE_B: PlayerInput = {
  name: "Marcus Vale",
  position: "WR",
  team: "Fictional Harbor Argonauts",
  projectedPoints: 13.0,
  injuryRisk: 0,
  matchupGrade: 5,
};

function PlayerCard({
  label,
  player,
  onChange,
}: {
  label: string;
  player: PlayerInput;
  onChange: (p: PlayerInput) => void;
}) {
  const [projRaw, setProjRaw] = useState<string | null>(null);
  const id = label.replace(/\s/g, "-").toLowerCase();
  return (
    <fieldset className="war-room__card">
      <legend>{label}</legend>
      <p className="war-room__player">
        {player.name} · {player.position}
        <span className="war-room__team">{player.team}</span>
      </p>
      <label htmlFor={`${id}-proj`}>Projected points</label>
      <input
        id={`${id}-proj`}
        type="number"
        min={0}
        max={40}
        step={0.5}
        value={projRaw ?? String(player.projectedPoints)}
        onBlur={() => setProjRaw(null)}
        onChange={(e) => {
          const raw = e.target.value;
          if (raw === "") {
            setProjRaw(raw);
            return;
          }
          const v = Number(raw);
          if (Number.isFinite(v) && v >= 0 && v <= 40) {
            setProjRaw(raw);
            onChange({ ...player, projectedPoints: v });
          }
        }}
      />
      <label htmlFor={`${id}-matchup`}>Matchup grade (1 to 10)</label>
      <input
        id={`${id}-matchup`}
        type="range"
        min={1}
        max={10}
        step={1}
        value={player.matchupGrade}
        onChange={(e) =>
          onChange({ ...player, matchupGrade: Number(e.target.value) })
        }
      />
      <span className="war-room__range-value">{player.matchupGrade}</span>
      <label className="war-room__check" htmlFor={`${id}-injury`}>
        <input
          id={`${id}-injury`}
          type="checkbox"
          checked={player.injuryRisk > 0}
          onChange={(e) =>
            onChange({ ...player, injuryRisk: e.target.checked ? 0.5 : 0 })
          }
        />
        Listed as questionable
      </label>
    </fieldset>
  );
}

export function WarRoom() {
  const [a, setA] = useState<PlayerInput>(BASE_A);
  const [b, setB] = useState<PlayerInput>(BASE_B);
  const result = useMemo(() => recommend(a, b), [a, b]);

  return (
    <div className="war-room">
      <h4 className="war-room__title">Make the call</h4>
      <p className="war-room__setup">
        Week 11. One flex spot. Two players invented for this page. Change an
        input and watch the call, and its reasoning, change.
      </p>
      <div className="war-room__grid">
        <PlayerCard label="Option A" player={a} onChange={setA} />
        <PlayerCard label="Option B" player={b} onChange={setB} />
      </div>
      <div className="war-room__verdict" aria-live="polite">
        <p className="war-room__call">
          {result.tied ? "Too close to call" : `Start ${result.starter.name}`}
        </p>
        <ul>
          {result.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="war-room__disclaimer">
          A simplified illustration: synthetic players, deterministic rules,
          no live league data or model calls. The real agent's logic is
          documented in the{" "}
          <a href="https://github.com/Conmcgr/espn-ff-assistant">repository</a>.
        </p>
      </div>
    </div>
  );
}
