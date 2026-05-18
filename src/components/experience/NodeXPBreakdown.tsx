import React from "react";
import { TrendingUp } from "lucide-react";

interface NodeXPBreakdownProps {
  baseXP: number;
  bonuses: {
    firstCompletion?: number;
    perfectScore?: number;
    speedBonus?: number;
  };
  multipliers: {
    streak?: number;
    traits?: number;
    synergy?: number;
  };
  totalXP: number;
}

const Row: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className="flex justify-between text-xs">
    <span style={{ color: highlight ? "#FFC107" : "#8888BB" }}>{label}</span>
    <span style={{ color: highlight ? "#FFC107" : "#E8E8F0", fontFamily: "monospace", fontWeight: highlight ? 700 : 400 }}>
      {value}
    </span>
  </div>
);

export const NodeXPBreakdown: React.FC<NodeXPBreakdownProps> = ({
  baseXP, bonuses, multipliers, totalXP,
}) => {
  return (
    <div
      className="rounded-lg p-3 border space-y-1.5"
      style={{ background: "rgba(20,20,30,0.6)", borderColor: "rgba(255,193,7,0.25)" }}
    >
      <div className="flex items-center gap-2 mb-2">
        <TrendingUp className="h-3.5 w-3.5" style={{ color: "#FFC107" }} />
        <span
          className="text-xs uppercase tracking-wider"
          style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#FFC107" }}
        >
          Recompensa de XP
        </span>
      </div>

      <Row label="Base" value={`${baseXP} XP`} />
      {bonuses.firstCompletion ? <Row label="Primera vez" value={`+${bonuses.firstCompletion} XP`} /> : null}
      {bonuses.perfectScore ? <Row label="Puntuación perfecta" value={`+${bonuses.perfectScore} XP`} /> : null}
      {bonuses.speedBonus ? <Row label="Bonus velocidad" value={`+${bonuses.speedBonus} XP`} /> : null}

      {multipliers.streak ? <Row label="Racha" value={`x${multipliers.streak.toFixed(2)}`} /> : null}
      {multipliers.traits ? <Row label="Traits" value={`x${multipliers.traits.toFixed(2)}`} /> : null}
      {multipliers.synergy ? <Row label="Sinergia" value={`x${multipliers.synergy.toFixed(2)}`} /> : null}

      <div className="h-px my-1.5" style={{ background: "rgba(255,255,255,0.08)" }} />
      <Row label="Total" value={`${totalXP} XP`} highlight />
    </div>
  );
};

export default NodeXPBreakdown;
