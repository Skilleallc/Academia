import React, { useState } from "react";
import {
  ALL_PATHS, NODE_MAP, PATH_COLORS, PHASES, NodeStatus, PathId, TreeNode, ClassChoice,
} from "@/data/careerTreeData";
import { Lock, Check, ChevronDown, Trophy } from "lucide-react";

interface ClassicTreeViewProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  pathFilters: Record<string, boolean>;
  chosenClass: ClassChoice | null;
  onNodeClick: (node: TreeNode) => void;
  onEngageBoss: (node: TreeNode) => void;
  selectedNodeId?: string | null;
}

const ClassicTreeView: React.FC<ClassicTreeViewProps> = ({
  nodeStatuses, unlockedPhases, pathFilters, chosenClass, onNodeClick, onEngageBoss, selectedNodeId,
}) => {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});
  const toggle = (p: number) => setCollapsed((s) => ({ ...s, [p]: !s[p] }));

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#FFFFFF" }}>
      {PHASES.map((phase) => {
        const phaseUnlocked = unlockedPhases.has(phase.phase);
        const isCollapsed = collapsed[phase.phase] ?? false;

        const visiblePaths = phase.pathIds
          .map((pid) => ALL_PATHS.find((p) => p.id === pid))
          .filter((p): p is NonNullable<typeof p> => !!p)
          .filter((p) => {
            if (p.id in pathFilters && pathFilters[p.id] === false) return false;
            if (phase.phase === 2 && chosenClass && p.classReq && p.classReq !== chosenClass) return false;
            return true;
          });

        if (visiblePaths.length === 0) return null;

        const allNodeIds = visiblePaths.flatMap((p) => [...p.nodeIds, p.bossId]);
        const completed = allNodeIds.filter((id) => nodeStatuses[id] === "completed").length;
        const total = allNodeIds.length;
        const pct = total > 0 ? (completed / total) * 100 : 0;

        return (
          <section key={phase.phase}>
            {/* Phase header — compact */}
            <div style={{ padding: "12px 16px 8px", borderBottom: "1px solid #E2E8F0", background: "#FFFFFF" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
                  <button onClick={() => toggle(phase.phase)} aria-label="Toggle">
                    <ChevronDown
                      size={16}
                      color="#94A3B8"
                      style={{ transform: isCollapsed ? "rotate(-90deg)" : "none", transition: "transform .2s" }}
                    />
                  </button>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontSize: 11, color: "#94A3B8", fontWeight: 600,
                      textTransform: "uppercase", letterSpacing: "0.05em",
                    }}>
                      Fase {phase.phase}
                      {!phaseUnlocked && <span style={{ marginLeft: 6, color: "#CBD5E1" }}>· Bloqueada</span>}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A" }}>
                      {phase.name}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{completed}/{total}</div>
                  <div style={{ fontSize: 11, color: "#94A3B8" }}>completados</div>
                </div>
              </div>
              <div style={{ marginTop: 8, height: 3, background: "#F1F5F9", borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${pct}%`, background: "#10B981",
                  borderRadius: 2, transition: "width .5s ease",
                }} />
              </div>
            </div>

            {!isCollapsed && visiblePaths.map((path) => {
              const pathColor = PATH_COLORS[path.id as PathId] ?? "#666";
              const items = [...path.nodeIds, path.bossId].map((id) => NODE_MAP[id]).filter(Boolean);
              const pathCompleted = items.filter((n) => nodeStatuses[n.id] === "completed").length;
              const pathPct = items.length > 0 ? (pathCompleted / items.length) * 100 : 0;

              return (
                <div key={path.id}>
                  {/* Path header — compact */}
                  <div style={{
                    padding: "8px 16px", display: "flex", alignItems: "center",
                    justifyContent: "space-between", background: "#FAFAFA",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: pathColor }} />
                      <span style={{
                        fontSize: 12, fontWeight: 700, color: "#0F172A",
                        textTransform: "uppercase", letterSpacing: "0.08em",
                      }}>
                        {path.name}
                      </span>
                    </div>
                    <span style={{ fontSize: 12, color: "#94A3B8" }}>{pathCompleted}/{items.length}</span>
                  </div>
                  <div style={{ height: 2, background: `${pathColor}20` }}>
                    <div style={{
                      height: "100%", width: `${pathPct}%`, background: pathColor,
                      transition: "width .5s ease",
                    }} />
                  </div>

                  {/* Node rows — compact */}
                  <ul>
                    {items.map((node, idx) => {
                      const status = nodeStatuses[node.id] ?? "locked";
                      const isBoss = node.type === "boss";
                      const isSelected = selectedNodeId === node.id;
                      const handle = () => (isBoss ? onEngageBoss(node) : onNodeClick(node));

                      const dotBg =
                        status === "completed" ? pathColor :
                        status === "available" ? `${pathColor}15` : "#F1F5F9";
                      const dotBorder =
                        status === "completed" ? pathColor :
                        status === "available" ? pathColor : "#E2E8F0";

                      return (
                        <li key={node.id}>
                          <button
                            onClick={handle}
                            style={{
                              width: "100%",
                              display: "flex", alignItems: "center", gap: 12,
                              padding: "10px 16px",
                              borderBottom: "1px solid #F1F5F9",
                              cursor: "pointer",
                              transition: "background .15s",
                              background: isSelected ? "#F8FAFC" : "transparent",
                              textAlign: "left",
                            }}
                            onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "#FAFAFA"; }}
                            onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
                          >
                            {/* Status indicator */}
                            <div style={{
                              width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                              display: "flex", alignItems: "center", justifyContent: "center",
                              background: dotBg, border: `2px solid ${dotBorder}`,
                            }}>
                              {status === "completed" ? (
                                <Check size={14} color="#FFFFFF" strokeWidth={3} />
                              ) : status === "available" ? (
                                <span style={{ fontSize: 13, fontWeight: 700, color: pathColor }}>{idx + 1}</span>
                              ) : (
                                <Lock size={12} color="#CBD5E1" />
                              )}
                            </div>

                            {/* Info */}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                <span style={{
                                  fontSize: 14,
                                  fontWeight: status === "locked" ? 400 : 600,
                                  color: status === "locked" ? "#94A3B8" : "#0F172A",
                                  lineHeight: 1.3,
                                }}>
                                  {node.title}
                                </span>
                                {isBoss && (
                                  <span style={{
                                    fontSize: 10, fontWeight: 700,
                                    background: "#FFF7ED", color: "#D97706",
                                    border: "1px solid #FDE68A",
                                    borderRadius: 4, padding: "1px 5px",
                                  }}>BOSS</span>
                                )}
                              </div>
                              <span style={{
                                fontSize: 12, color: "#94A3B8",
                                display: "block", marginTop: 1,
                                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                              }}>
                                {node.description}
                              </span>
                            </div>

                            {/* Status / XP */}
                            <div style={{ flexShrink: 0, textAlign: "right" }}>
                              {status === "completed" ? (
                                <span style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}>✓ Completado</span>
                              ) : status === "available" ? (
                                <span style={{ fontSize: 12, color: "#F5A623", fontWeight: 700 }}>+{node.xp} XP</span>
                              ) : (
                                <span style={{ fontSize: 12, color: "#CBD5E1" }}>🔒 Bloqueado</span>
                              )}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </section>
        );
      })}

      <div style={{
        display: "flex", alignItems: "center", gap: 8, justifyContent: "center",
        padding: "16px 0 24px", fontSize: 12, color: "#94A3B8",
      }}>
        <Trophy size={14} />
        Completa todos los nodos para dominar tu Career Tree.
      </div>
    </div>
  );
};

export default ClassicTreeView;
