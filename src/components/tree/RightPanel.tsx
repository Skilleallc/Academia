import React from "react";
import {
  ALL_PATHS, PATH_COLORS, NODE_MAP, PATH_MAP,
  TreeNode, PathId, NodeStatus, DIMENSION_MAP,
} from "@/data/careerTreeData";
import {
  Lock, X, Check, BookOpen, Video, ClipboardList, PenLine,
  Sparkles, Swords, Clock, MousePointer,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type ContentKind = "lectura" | "video" | "prueba" | "ejercicio" | "reflexion" | "boss" | "hito";

function getContentMeta(node: TreeNode): {
  kind: ContentKind;
  label: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  duration: string;
} {
  if (node.type === "boss") return { kind: "boss", label: "Reto Boss", icon: Swords, duration: "~30 min" };
  if (node.type === "phase_hub") return { kind: "hito", label: "Hito de fase", icon: Sparkles, duration: "~2 min" };
  if (node.type === "passive") return { kind: "hito", label: "Pasivo", icon: Sparkles, duration: "—" };
  switch (node.activityType) {
    case "quiz": return { kind: "prueba", label: "Prueba", icon: ClipboardList, duration: "~10 min" };
    case "survey": return { kind: "prueba", label: "Encuesta", icon: ClipboardList, duration: "~8 min" };
    case "result": return { kind: "lectura", label: "Lectura", icon: BookOpen, duration: "~5 min" };
    case "exercise": return { kind: "ejercicio", label: "Ejercicio", icon: PenLine, duration: "~15 min" };
    case "video": return { kind: "video", label: "Video", icon: Video, duration: "~12 min" };
    default: return { kind: "lectura", label: "Contenido", icon: BookOpen, duration: "~10 min" };
  }
}

interface RightPanelProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  selectedPath: PathId | null;
  onSelectPath: (pathId: PathId | null) => void;
  selectedNode: TreeNode | null;
  onClearSelectedNode: () => void;
  selectedEmblem?: PathId | null;
  onClearSelectedEmblem?: () => void;
  onCompleteNode: (node: TreeNode) => void;
  getMissingRequirements: (node: TreeNode) => { phaseLocked: boolean; missingNodes: TreeNode[] };
  totalXp: number;
  streak: number;
  currentPhase: number;
}

const RightPanel: React.FC<RightPanelProps> = ({
  nodeStatuses, selectedNode, onClearSelectedNode,
  selectedEmblem, onClearSelectedEmblem,
  onCompleteNode, getMissingRequirements,
}) => {
  return (
    <div
      className="hidden lg:flex flex-col flex-shrink-0"
      style={{
        width: 320,
        background: "#FFFFFF",
        borderLeft: "1px solid #E2E8F0",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {!selectedNode && !selectedEmblem && (
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: 32, textAlign: "center",
        }}>
          <div style={{
            width: 48, height: 48,
            background: "#F8FAFC", borderRadius: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 12,
          }}>
            <MousePointer size={20} color="#CBD5E1" />
          </div>
          <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5 }}>
            Selecciona un módulo para ver sus detalles
          </p>
        </div>
      )}

      {selectedNode && (() => {
        const meta = getContentMeta(selectedNode);
        const pathColor = PATH_COLORS[selectedNode.pathId] || "#2563EB";
        const status = nodeStatuses[selectedNode.id] || "locked";
        const MetaIcon = meta.icon;
        const isBoss = selectedNode.type === "boss";

        return (
          <>
            {/* Header */}
            <div style={{ padding: 16, borderBottom: "1px solid #F1F5F9" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: 11, fontWeight: 600,
                    background: `${pathColor}12`,
                    color: pathColor,
                    border: `1px solid ${pathColor}30`,
                    borderRadius: 4, padding: "2px 8px",
                  }}>
                    {(selectedNode.pathId || "GENERAL").toUpperCase()}
                  </span>
                  <span style={{
                    fontSize: 11, fontWeight: 600,
                    background: "#F8FAFC", color: "#64748B",
                    border: "1px solid #E2E8F0",
                    borderRadius: 4, padding: "2px 8px",
                  }}>
                    {isBoss ? "👑 BOSS" : selectedNode.type === "phase_hub" ? "✨ Hito" : meta.label}
                  </span>
                </div>
                <button onClick={onClearSelectedNode} aria-label="Cerrar" style={{ flexShrink: 0 }}>
                  <X size={16} color="#94A3B8" />
                </button>
              </div>

              <h3 style={{
                fontSize: 17, fontWeight: 700, color: "#0F172A",
                marginBottom: 6, lineHeight: 1.3,
              }}>
                {selectedNode.title}
              </h3>

              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#F5A623", fontWeight: 700 }}>
                  ⚡ {selectedNode.xp} XP
                </span>
                <span style={{ fontSize: 12, color: "#94A3B8", display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Clock size={12} /> {meta.duration}
                </span>
              </div>
            </div>

            {/* Scroll area */}
            <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
              <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.6, marginBottom: 20 }}>
                {selectedNode.description}
              </p>

              {/* Dimensiones */}
              {selectedNode.dimensionDeltas && selectedNode.dimensionDeltas.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <div style={{
                    fontSize: 11, fontWeight: 700, color: "#94A3B8",
                    textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10,
                  }}>
                    Atributos que ganas
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {selectedNode.dimensionDeltas.map((d) => {
                      const dim = DIMENSION_MAP[d.dimension];
                      const label = dim?.label || d.dimension;
                      const pct = Math.min(100, Math.abs(d.delta) * 12);
                      return (
                        <div key={d.dimension} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 12, color: "#475569", width: 140, flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {label}
                          </span>
                          <div style={{ flex: 1, height: 5, background: "#F1F5F9", borderRadius: 3, overflow: "hidden" }}>
                            <div style={{ width: `${pct}%`, height: "100%", background: pathColor, borderRadius: 3 }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 700, color: pathColor, width: 28, textAlign: "right" }}>
                            +{d.delta}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Trait — BOSS */}
              {isBoss && (
                <div style={{
                  background: "#FFFBEB",
                  border: "1px solid #FDE68A",
                  borderRadius: 10,
                  padding: 12,
                  marginBottom: 20,
                }}>
                  <div style={{
                    fontSize: 11, fontWeight: 700, color: "#D97706",
                    textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6,
                  }}>
                    👑 Trait Permanente
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 4 }}>
                    Maestría de {selectedNode.title}
                  </div>
                  <div style={{ fontSize: 12, color: "#92400E" }}>
                    Desbloqueás un trait permanente al derrotar este boss.
                  </div>
                </div>
              )}

              {/* Estado completado */}
              {status === "completed" && (
                <div style={{
                  background: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  borderRadius: 10,
                  padding: 12,
                  marginBottom: 20,
                  display: "flex", alignItems: "center", gap: 10,
                }}>
                  <div style={{
                    width: 32, height: 32,
                    background: "#10B981", borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Check size={16} color="#FFFFFF" strokeWidth={3} />
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#065F46" }}>Completado</div>
                    <div style={{ fontSize: 12, color: "#059669" }}>Tu progreso quedó registrado</div>
                  </div>
                </div>
              )}

              {/* Acción */}
              {status === "available" && (
                <button
                  onClick={() => onCompleteNode(selectedNode)}
                  style={{
                    width: "100%", padding: 12,
                    background: pathColor, color: "#FFFFFF",
                    border: "none", borderRadius: 10,
                    fontSize: 14, fontWeight: 700,
                    cursor: "pointer", transition: "opacity .2s",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.opacity = "0.9")}
                  onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {isBoss ? "Enfrentar Boss →" : "Comenzar Módulo →"}
                </button>
              )}

              {status === "locked" && (() => {
                const { phaseLocked, missingNodes } = getMissingRequirements(selectedNode);
                return (
                  <div style={{
                    background: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    borderRadius: 10,
                    padding: 12,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                      <Lock size={14} color="#94A3B8" />
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Bloqueado
                      </span>
                    </div>
                    {phaseLocked && (
                      <p style={{ fontSize: 12, color: "#64748B", marginBottom: 6 }}>
                        Fase {selectedNode.phase} aún no desbloqueada.
                      </p>
                    )}
                    {missingNodes.length > 0 && (
                      <>
                        <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 4 }}>Requisitos:</div>
                        <ul style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          {missingNodes.slice(0, 4).map((m) => (
                            <li key={m.id} style={{ fontSize: 12, color: "#475569" }}>• {m.title}</li>
                          ))}
                          {missingNodes.length > 4 && (
                            <li style={{ fontSize: 12, color: "#94A3B8" }}>+{missingNodes.length - 4} más</li>
                          )}
                        </ul>
                      </>
                    )}
                    {!phaseLocked && missingNodes.length === 0 && (
                      <p style={{ fontSize: 12, color: "#64748B" }}>
                        Completá los módulos anteriores para desbloquear.
                      </p>
                    )}
                  </div>
                );
              })()}
            </div>
          </>
        );
      })()}

      {!selectedNode && selectedEmblem && (() => {
        const path = PATH_MAP[selectedEmblem];
        const color = PATH_COLORS[selectedEmblem] || "#2563EB";
        const completedCount = path ? path.nodeIds.filter((id) => nodeStatuses[id] === "completed").length : 0;
        const totalCount = path ? path.nodeIds.length : 0;
        return (
          <div style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{
                fontSize: 11, fontWeight: 600,
                background: `${color}12`, color, border: `1px solid ${color}30`,
                borderRadius: 4, padding: "2px 8px",
              }}>
                {selectedEmblem.toUpperCase()}
              </span>
              <button onClick={onClearSelectedEmblem} aria-label="Cerrar">
                <X size={16} color="#94A3B8" />
              </button>
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: "#0F172A", marginBottom: 8 }}>
              {path?.name || selectedEmblem}
            </h3>
            <div style={{
              background: `${color}10`, border: `1px solid ${color}30`,
              borderRadius: 10, padding: 12, marginBottom: 12,
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                Progreso del Path
              </div>
              <div style={{ fontSize: 14, color: "#0F172A", fontWeight: 700 }}>
                {completedCount}/{totalCount} nodos
              </div>
            </div>
            <p style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>
              Este es el emblema del path. Marca el final del camino, tras superar al boss.
            </p>
          </div>
        );
      })()}
    </div>
  );
};

export default RightPanel;
