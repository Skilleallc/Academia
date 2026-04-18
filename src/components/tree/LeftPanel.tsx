import React from "react";
import {
  ALL_PATHS, PHASES, PHASE_COLORS, PATH_COLORS, NODE_MAP,
  TreePath, PathId, PhaseKey, NodeStatus,
  SAGE_PASSIVE_NODE, SYNERGY_BONUSES,
} from "@/data/careerTreeData";
import { ChevronDown, ChevronRight, Lock, Check, Swords, Crown } from "lucide-react";

interface LeftPanelProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  selectedPath: PathId | null;
  onSelectPath: (pathId: PathId | null) => void;
  currentPhase: number;
}

const hexToRgba = (hex: string, a: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

const LeftPanel: React.FC<LeftPanelProps> = ({
  nodeStatuses, unlockedPhases, selectedPath, onSelectPath, currentPhase,
}) => {
  const [collapsedPhases, setCollapsedPhases] = React.useState<Set<number>>(new Set());

  const togglePhase = (phase: number) => {
    setCollapsedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phase)) next.delete(phase);
      else next.add(phase);
      return next;
    });
  };

  const getPathProgress = (path: TreePath) => {
    const completed = path.nodeIds.filter((id) => nodeStatuses[id] === "completed").length;
    return { completed, total: path.nodeIds.length, pct: path.nodeIds.length > 0 ? Math.round((completed / path.nodeIds.length) * 100) : 0 };
  };

  const getBossStatus = (bossId: string): "locked" | "available" | "completed" => {
    return (nodeStatuses[bossId] as "locked" | "available" | "completed") || "locked";
  };

  const getPhasePathCompletedBossCount = (phase: PhaseKey) => {
    const phasePaths = ALL_PATHS.filter((p) => p.phase === phase);
    const completed = phasePaths.filter((p) => nodeStatuses[p.bossId] === "completed").length;
    return { completed, total: phasePaths.length };
  };

  // Check synergy status
  const getSynergyStatus = () => {
    if (SYNERGY_BONUSES.length === 0) return "hidden";
    const synergy = SYNERGY_BONUSES[0];
    const allCompleted = synergy.triggerBosses.every((b) => nodeStatuses[b] === "completed");
    if (allCompleted) return "activated";
    const anyStarted = synergy.triggerBosses.some((b) => {
      const path = ALL_PATHS.find((p) => p.bossId === b);
      return path?.nodeIds.some((id) => nodeStatuses[id] === "completed" || nodeStatuses[id] === "available");
    });
    return anyStarted ? "available" : "hidden";
  };

  const sageActive = Object.keys(nodeStatuses).some(
    (id) => id.startsWith("boss-1") && nodeStatuses[id] === "completed"
  ) === false && Object.keys(nodeStatuses).some(
    (id) => id.startsWith("boss-1")
  );

  return (
    <div
      className="hidden lg:flex flex-col overflow-y-auto flex-shrink-0"
      style={{
        width: 240,
        background: "#08080F",
        borderRight: "1px solid #1A1A2E",
      }}
    >
      {/* Header - current phase badge */}
      <div className="p-3 border-b" style={{ borderColor: "#1A1A2E" }}>
        <span
          className="px-2 py-1 rounded text-xs font-bold inline-block"
          style={{
            background: hexToRgba(PHASE_COLORS[currentPhase as PhaseKey] || "#666", 0.2),
            color: PHASE_COLORS[currentPhase as PhaseKey] || "#666",
          }}
        >
          FASE {currentPhase}
        </span>
      </div>

      {/* Phase sections */}
      {PHASES.map((phase) => {
        const unlocked = unlockedPhases.has(phase.phase);
        const collapsed = collapsedPhases.has(phase.phase);
        const bossCount = getPhasePathCompletedBossCount(phase.phase as PhaseKey);
        const phasePaths = ALL_PATHS.filter((p) => p.phase === phase.phase);

        return (
          <div key={phase.phase}>
            {/* Phase header */}
            <button
              className="w-full flex items-center justify-between px-3 py-2 text-left"
              style={{
                background: hexToRgba(phase.color, 0.08),
              }}
              onClick={() => togglePhase(phase.phase)}
              title={!unlocked ? "Fase bloqueada — explorable pero no accesible" : undefined}
            >
              <div className="flex items-center gap-2">
                {!unlocked ? (
                  <Lock className="h-3 w-3" style={{ color: "#444" }} />
                ) : collapsed ? (
                  <ChevronRight className="h-3 w-3" style={{ color: phase.color }} />
                ) : (
                  <ChevronDown className="h-3 w-3" style={{ color: phase.color }} />
                )}
                <span
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: 10,
                    textTransform: "uppercase" as const,
                    color: unlocked ? phase.color : "#444",
                    letterSpacing: 1,
                  }}
                >
                  {phase.name}
                </span>
              </div>
              {unlocked && (
                <span style={{ fontSize: 9, color: "#6666AA" }}>
                  {bossCount.completed}/{bossCount.total} BOSS
                </span>
              )}
            </button>

            {/* Paths */}
            {!collapsed && (
              <div>
                {phasePaths.map((path) => {
                  const progress = getPathProgress(path);
                  const bossStatus = getBossStatus(path.bossId);
                  const isSelected = selectedPath === path.id;
                  const allComplete = progress.pct === 100 && bossStatus === "completed";
                  const pathColor = PATH_COLORS[path.id];

                  return (
                    <div key={path.id}>
                      {/* Path item */}
                      <button
                        className="w-full text-left px-3 py-2.5 transition-all duration-150"
                        style={{
                          height: 52,
                          background: isSelected ? hexToRgba(pathColor, 0.1) : "transparent",
                          borderLeft: isSelected
                            ? `3px solid ${pathColor}`
                            : "3px solid transparent",
                          opacity: unlocked ? 1 : 0.55,
                        }}
                        title={!unlocked ? `Disponible en Fase ${phase.phase} — selecciona para ver detalles` : undefined}
                        onClick={() => onSelectPath(isSelected ? null : path.id)}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = hexToRgba(pathColor, 0.05);
                            e.currentTarget.style.borderLeft = `3px solid ${hexToRgba(pathColor, 0.4)}`;
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.borderLeft = "3px solid transparent";
                          }
                        }}
                      >
                        <div className="flex items-center gap-2">
                          {/* Dot / check / lock */}
                          <div className="flex-shrink-0">
                            {allComplete ? (
                              <div
                                className="flex items-center justify-center rounded-full"
                                style={{
                                  width: 14, height: 14,
                                  background: hexToRgba(pathColor, 0.3),
                                  border: `1.5px solid ${pathColor}`,
                                }}
                              >
                                <Check className="h-2.5 w-2.5" style={{ color: pathColor }} />
                              </div>
                            ) : (
                              <div
                                className="rounded-full"
                                style={{
                                  width: isSelected ? 14 : 10,
                                  height: isSelected ? 14 : 10,
                                  background: pathColor,
                                  boxShadow: isSelected ? `0 0 8px ${hexToRgba(pathColor, 0.6)}` : "none",
                                  transition: "all 0.15s ease",
                                }}
                              />
                            )}
                          </div>

                          {/* Text */}
                          <div className="flex-1 min-w-0">
                            <div
                              style={{
                                fontFamily: "Syne, sans-serif",
                                fontWeight: 600,
                                fontSize: 13,
                                color: allComplete ? hexToRgba("#E8E8F0", 0.7) : "#E8E8F0",
                                whiteSpace: "nowrap" as const,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {path.name}
                            </div>
                            <div style={{ fontSize: 10, color: "#6666AA" }}>
                              {progress.completed}/{progress.total} nodos
                            </div>
                          </div>

                          {/* Progress */}
                          <div className="flex flex-col items-center flex-shrink-0" style={{ width: 24 }}>
                            <div
                              className="rounded-full overflow-hidden"
                              style={{
                                width: 3,
                                height: 24,
                                background: "#1A1A2E",
                              }}
                            >
                              <div
                                style={{
                                  width: 3,
                                  height: `${progress.pct}%`,
                                  background: pathColor,
                                  borderRadius: 3,
                                  transition: "height 0.3s ease",
                                }}
                              />
                            </div>
                            <span style={{ fontSize: 9, fontFamily: "monospace", color: "#6666AA", marginTop: 2 }}>
                              {progress.pct}%
                            </span>
                          </div>
                        </div>
                      </button>

                      {/* Boss indicator */}
                      {(bossStatus === "available" || bossStatus === "completed") && (
                        <div
                          className="mx-3 mb-1 px-2 py-1 flex items-center gap-1.5"
                          style={{
                            height: 32,
                            background: bossStatus === "completed"
                              ? "rgba(255,215,0,0.06)"
                              : "rgba(255,152,0,0.06)",
                            borderLeft: bossStatus === "completed"
                              ? "2px solid rgba(255,215,0,0.6)"
                              : "2px solid rgba(255,152,0,0.6)",
                            borderRadius: "0 4px 4px 0",
                            animation: bossStatus === "available" ? "pulse 2s infinite" : "none",
                          }}
                        >
                          {bossStatus === "completed" ? (
                            <Crown className="h-3 w-3" style={{ color: "#FFD700" }} />
                          ) : (
                            <Swords className="h-3 w-3" style={{ color: "#FF9800" }} />
                          )}
                          <span
                            style={{
                              fontSize: 9,
                              color: bossStatus === "completed" ? "#FFD700" : "#FF9800",
                              fontWeight: 600,
                            }}
                          >
                            {bossStatus === "completed" ? "BOSS derrotado" : "BOSS disponible"}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Synergy bonus for Phase 1 */}
                {phase.phase === 1 && (() => {
                  const synergyStatus = getSynergyStatus();
                  if (synergyStatus === "hidden") return null;
                  return (
                    <div
                      className="mx-3 my-1 px-2 py-1.5 rounded"
                      style={{
                        background: "rgba(79,195,247,0.06)",
                        borderLeft: "2px solid rgba(79,195,247,0.4)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          color: synergyStatus === "activated" ? "#4FC3F7" : "#6666AA",
                          fontWeight: 600,
                        }}
                      >
                        {synergyStatus === "activated" ? "⟁ SYNERGY ACTIVADO" : "⟁ SYNERGY disponible"}
                      </span>
                    </div>
                  );
                })()}

                {/* Sage Passive for Phase 1 */}
                {phase.phase === 1 && (
                  <div
                    className="mx-3 my-1 px-2 py-1.5 rounded"
                    style={{
                      background: "rgba(206,147,216,0.06)",
                      borderLeft: "2px dashed #CE93D8",
                    }}
                  >
                    <span style={{ fontSize: 10, color: sageActive ? "#CE93D8" : "#6666AA" }}>
                      SAGE PASSIVE — {sageActive ? "Activo" : "Inactivo"}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default LeftPanel;
