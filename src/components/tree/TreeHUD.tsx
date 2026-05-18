import React from "react";
import {
  ALL_PATHS, NODE_MAP, PHASES, PHASE_COLORS,
  NodeStatus, PhaseKey, TreeNode,
} from "@/data/careerTreeData";
import { Flame, Swords, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useUserExperience } from "@/hooks/useUserExperience";

interface TreeHUDProps {
  currentPhase: number;
  totalXp: number;
  streak: number;
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  onEngageBoss: (node: TreeNode) => void;
}

interface TreeHUDProps {
  currentPhase: number;
  totalXp: number;
  streak: number;
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  onEngageBoss: (node: TreeNode) => void;
}

const hexToRgba = (hex: string, a: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

// Placeholder level curve: nivel = floor(sqrt(xp / 100))
// TODO: reemplazar con la fórmula oficial cuando esté definida.
const xpForLevel = (lvl: number) => lvl * lvl * 100;
const levelFromXp = (xp: number) => Math.floor(Math.sqrt(Math.max(0, xp) / 100));

const TreeHUD: React.FC<TreeHUDProps> = ({
  currentPhase, totalXp, streak, nodeStatuses, unlockedPhases, onEngageBoss,
}) => {
  const phaseMeta = PHASES.find((p) => p.phase === currentPhase) ?? PHASES[0];
  const phaseColor = PHASE_COLORS[currentPhase as PhaseKey] ?? "#666";

  const level = levelFromXp(totalXp);
  const curBase = xpForLevel(level);
  const nextBase = xpForLevel(level + 1);
  const xpIntoLevel = totalXp - curBase;
  const xpSpan = Math.max(1, nextBase - curBase);
  const xpPct = Math.min(100, Math.round((xpIntoLevel / xpSpan) * 100));

  const phasePaths = ALL_PATHS.filter((p) => p.phase === currentPhase);
  const pathsCompleted = phasePaths.filter((p) => nodeStatuses[p.bossId] === "completed").length;
  const pathsPct = phasePaths.length > 0 ? Math.round((pathsCompleted / phasePaths.length) * 100) : 0;

  // Next available BOSS in current phase (fallback to any phase)
  const findAvailableBoss = (): TreeNode | null => {
    const inPhase = phasePaths.find((p) => nodeStatuses[p.bossId] === "available");
    if (inPhase) return NODE_MAP[inPhase.bossId] ?? null;
    const anyPath = ALL_PATHS.find((p) => nodeStatuses[p.bossId] === "available" && unlockedPhases.has(p.phase));
    return anyPath ? NODE_MAP[anyPath.bossId] ?? null : null;
  };
  const activeBoss = findAvailableBoss();

  const Divider = () => (
    <div className="h-8 w-px" style={{ background: "rgba(255,255,255,0.05)" }} />
  );

  return (
    <div
      className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
      style={{ height: 56 }}
    >
      <div
        className="h-full w-full flex items-center gap-3 sm:gap-5 px-4 pointer-events-auto"
        style={{
          background: "rgba(8,8,15,0.78)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderTop: `1px solid rgba(255,255,255,0.06)`,
          boxShadow: `0 -1px 18px ${hexToRgba(phaseColor, 0.18)}`,
        }}
      >
        {/* Fase */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className="px-2 py-1 rounded"
            style={{
              background: hexToRgba(phaseColor, 0.18),
              color: phaseColor,
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 10,
              letterSpacing: 1.2,
              textTransform: "uppercase",
            }}
          >
            FASE {currentPhase} · {phaseMeta.name}
          </span>
        </div>

        <Divider />

        {/* Nivel + XP */}
        <div className="flex items-center gap-3 flex-shrink-0 min-w-[160px]">
          <div
            style={{
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: 22,
              color: "#E8E8F0",
              lineHeight: 1,
            }}
          >
            {level}
          </div>
          <div className="flex flex-col gap-1" style={{ minWidth: 120 }}>
            <span
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: 9,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#6666AA",
              }}
            >
              Nivel
            </span>
            <div
              className="rounded-full overflow-hidden"
              style={{ height: 3, background: "#1A1A2E", width: "100%" }}
            >
              <div
                style={{
                  width: `${xpPct}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${phaseColor}, ${hexToRgba(phaseColor, 0.6)})`,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 9, color: "#8888BB" }}>
              {xpIntoLevel} / {xpSpan} · <span style={{ color: "#C8A96E" }}>{totalXp} XP</span>
            </span>
          </div>
        </div>

        <Divider />

        {/* Racha */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Flame className="h-4 w-4" style={{ color: streak > 0 ? "#FF9800" : "#444" }} />
          <div className="flex flex-col leading-tight">
            <span style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 700, color: "#E8E8F0" }}>
              {streak}
            </span>
            <span
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: 8,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: "#6666AA",
              }}
            >
              Racha
            </span>
          </div>
        </div>

        <Divider />

        {/* Paths completados */}
        <div className="hidden sm:flex flex-col gap-1 flex-shrink-0" style={{ minWidth: 110 }}>
          <span
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: 9,
              letterSpacing: 1,
              textTransform: "uppercase",
              color: "#6666AA",
            }}
          >
            Paths · Fase {currentPhase}
          </span>
          <div className="flex items-center gap-2">
            <div
              className="rounded-full overflow-hidden flex-1"
              style={{ height: 3, background: "#1A1A2E" }}
            >
              <div
                style={{
                  width: `${pathsPct}%`,
                  height: "100%",
                  background: phaseColor,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 10, color: "#8888BB" }}>
              {pathsCompleted}/{phasePaths.length}
            </span>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* BOSS activo */}
        {activeBoss && (
          <button
            onClick={() => onEngageBoss(activeBoss)}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded transition-all"
            style={{
              background: "rgba(255,152,0,0.08)",
              border: "1px solid rgba(255,152,0,0.35)",
              color: "#FF9800",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,152,0,0.15)";
              e.currentTarget.style.borderColor = "rgba(255,152,0,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,152,0,0.08)";
              e.currentTarget.style.borderColor = "rgba(255,152,0,0.35)";
            }}
          >
            <Swords className="h-3.5 w-3.5" />
            <div className="flex flex-col items-start leading-tight">
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontSize: 8,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: "rgba(255,152,0,0.7)",
                }}
              >
                BOSS disponible
              </span>
              <span
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  color: "#FFB74D",
                  maxWidth: 180,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {activeBoss.title ?? activeBoss.id}
              </span>
            </div>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default TreeHUD;
