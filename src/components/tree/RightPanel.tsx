import React from "react";
import {
  ALL_PATHS, PHASES, PHASE_COLORS, PATH_COLORS, NODE_MAP,
  TreeNode, PathId, PhaseKey, NodeStatus, DIMENSION_MAP,
} from "@/data/careerTreeData";
import {
  Lock, X, Flame, Star, Check, Swords, Crown,
  BookOpen, Video, ClipboardList, PenLine, Sparkles, Trophy, Clock, Award,
} from "lucide-react";
import { EmblemIcon } from "./PathEmblem";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectGroup, SelectItem, SelectLabel,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";

// ─── Heurística de tipo de contenido y duración ───
type ContentKind = "lectura" | "video" | "prueba" | "ejercicio" | "reflexion" | "boss" | "hito";

function getContentMeta(node: TreeNode): {
  kind: ContentKind;
  label: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  duration: string;
} {
  if (node.type === "boss") {
    return { kind: "boss", label: "Reto Boss", icon: Swords, duration: "~30 min" };
  }
  if (node.type === "phase_hub") {
    return { kind: "hito", label: "Hito de fase", icon: Sparkles, duration: "~2 min" };
  }
  if (node.type === "passive") {
    return { kind: "hito", label: "Pasivo", icon: Sparkles, duration: "—" };
  }
  switch (node.activityType) {
    case "quiz":
      return { kind: "prueba", label: "Prueba", icon: ClipboardList, duration: "~10 min" };
    case "survey":
      return { kind: "prueba", label: "Encuesta", icon: ClipboardList, duration: "~8 min" };
    case "result":
      return { kind: "lectura", label: "Lectura", icon: BookOpen, duration: "~5 min" };
    case "exercise":
      return { kind: "ejercicio", label: "Ejercicio práctico", icon: PenLine, duration: "~15 min" };
    case "video":
      return { kind: "video", label: "Video", icon: Video, duration: "~12 min" };
    default:
      return { kind: "lectura", label: "Contenido", icon: BookOpen, duration: "~10 min" };
  }
}

interface RightPanelProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  selectedPath: PathId | null;
  onSelectPath: (pathId: PathId | null) => void;
  selectedNode: TreeNode | null;
  onClearSelectedNode: () => void;
  onCompleteNode: (node: TreeNode) => void;
  getMissingRequirements: (node: TreeNode) => { phaseLocked: boolean; missingNodes: TreeNode[] };
  totalXp: number;
  streak: number;
  currentPhase: number;
}

const hexToRgba = (hex: string, a: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

const RightPanel: React.FC<RightPanelProps> = ({
  nodeStatuses, unlockedPhases, selectedPath, onSelectPath,
  selectedNode, onClearSelectedNode, onCompleteNode, getMissingRequirements,
  totalXp, streak, currentPhase,
}) => {
  const activePathColor = selectedPath ? PATH_COLORS[selectedPath] : "#9999BB";

  return (
    <div
      className="hidden lg:flex flex-col flex-shrink-0"
      style={{ width: 340, background: "#0A0A14", borderLeft: "1px solid #1A1A2E" }}
    >
      {/* ─── DROPDOWN DE PATHS ─── */}
      <div className="px-3 py-3 border-b flex-shrink-0" style={{ borderColor: "#1A1A2E", background: "#08080F" }}>
        <label
          htmlFor="path-select"
          style={{
            display: "block",
            fontFamily: "Syne, sans-serif",
            fontSize: 10,
            fontWeight: 700,
            color: "#9999BB",
            letterSpacing: 1.5,
            marginBottom: 6,
          }}
        >
          ILUMINAR CAMINO
        </label>
        <div className="relative">
          <Select
            value={selectedPath ?? "__all__"}
            onValueChange={(v) => onSelectPath((v === "__all__" ? null : v) as PathId | null)}
          >
            <SelectTrigger
              id="path-select"
              className="w-full h-9 rounded-md"
              style={{
                background: "#10101C",
                border: `1px solid ${selectedPath ? hexToRgba(activePathColor, 0.5) : "#1F1F35"}`,
                color: "#E8E8F0",
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                fontSize: 12,
                paddingLeft: 28,
              }}
            >
              <span
                aria-hidden
                className="absolute top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                  left: 10,
                  width: 10,
                  height: 10,
                  background: activePathColor,
                  boxShadow: selectedPath ? `0 0 8px ${hexToRgba(activePathColor, 0.7)}` : "none",
                }}
              />
              <SelectValue placeholder="Todos los caminos" />
            </SelectTrigger>
            <SelectContent
              position="popper"
              sideOffset={6}
              className="z-[60] max-h-[60vh]"
              style={{ background: "#10101C", border: "1px solid #1F1F35", color: "#E8E8F0" }}
            >
              <SelectItem value="__all__">Todos los caminos</SelectItem>
              {PHASES.map((phase) => {
                const phasePaths = ALL_PATHS.filter((p) => p.phase === phase.phase);
                const unlocked = unlockedPhases.has(phase.phase);
                return (
                  <SelectGroup key={phase.phase}>
                    <SelectLabel style={{ color: "#9999BB", fontSize: 10, letterSpacing: 1 }}>
                      {unlocked ? "" : "🔒 "}Fase {phase.phase} — {phase.name}
                    </SelectLabel>
                    {phasePaths.map((p) => {
                      const completed = p.nodeIds.filter((id) => nodeStatuses[id] === "completed").length;
                      return (
                        <SelectItem key={p.id} value={p.id} disabled={!unlocked}>
                          {p.name} · {completed}/{p.nodeIds.length}
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ─── BRIEF DEL NODO (panel central) ─── */}
      <div className="flex-1 overflow-y-auto" style={{ minHeight: 0 }}>
        {selectedNode ? (() => {
          const meta = getContentMeta(selectedNode);
          const pathColor = PATH_COLORS[selectedNode.pathId] || "#666";
          const status = nodeStatuses[selectedNode.id] || "locked";
          const MetaIcon = meta.icon;
          return (
            <div className="p-4">
              {/* Header con badges */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-bold" style={{
                      background: hexToRgba(pathColor, 0.2), color: pathColor, letterSpacing: 1,
                    }}>
                      {(selectedNode.pathId || "GENERAL").toUpperCase()}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded" style={{
                      background: "rgba(255,255,255,0.05)", color: "#6666AA", letterSpacing: 1,
                    }}>
                      FASE {selectedNode.phase}
                    </span>
                  </div>
                  <div style={{ color: pathColor, fontSize: 9, fontWeight: 700, letterSpacing: 1.5, marginBottom: 2 }}>
                    NODE DETAIL
                  </div>
                  <h3 style={{ color: "#E8E8F0", fontSize: 15, fontWeight: 700, fontFamily: "Syne, sans-serif", lineHeight: 1.25 }}>
                    {selectedNode.title}
                  </h3>
                </div>
                <button onClick={onClearSelectedNode} className="ml-2 flex-shrink-0" aria-label="Cerrar">
                  <X className="h-4 w-4" style={{ color: "#6666AA" }} />
                </button>
              </div>

              {/* Emblema del path */}
              <div
                className="mb-3 flex items-center justify-center rounded-md"
                style={{
                  height: 110,
                  background: `radial-gradient(circle at 50% 45%, ${hexToRgba(pathColor, 0.28)} 0%, ${hexToRgba(pathColor, 0.08)} 45%, rgba(8,8,16,0.95) 100%)`,
                  border: `1px solid ${hexToRgba(pathColor, 0.35)}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <svg width={88} height={88} viewBox="-36 -36 72 72" style={{ filter: `drop-shadow(0 0 12px ${hexToRgba(pathColor, 0.6)})` }}>
                  <circle cx={0} cy={0} r={28} fill="rgba(8,8,16,0.6)" stroke={hexToRgba(pathColor, 0.55)} strokeWidth={1.2} />
                  <g transform="scale(1.05)">
                    <EmblemIcon pathId={selectedNode.pathId as any} color={pathColor} />
                  </g>
                </svg>
              </div>

              {/* Meta: tipo + duración + XP */}
              <div className="grid grid-cols-3 gap-1.5 mb-3">
                <div className="flex items-center gap-1 px-1.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <MetaIcon className="h-3 w-3" style={{ color: pathColor }} />
                  <span style={{ color: "#E8E8F0", fontSize: 10, fontWeight: 600 }}>{meta.label}</span>
                </div>
                <div className="flex items-center gap-1 px-1.5 py-1.5 rounded" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <Clock className="h-3 w-3" style={{ color: "#9999BB" }} />
                  <span style={{ color: "#E8E8F0", fontSize: 10 }}>{meta.duration}</span>
                </div>
                <div className="flex items-center gap-1 px-1.5 py-1.5 rounded justify-center" style={{ background: "rgba(105,240,174,0.1)" }}>
                  <Award className="h-3 w-3" style={{ color: "#69F0AE" }} />
                  <span style={{ color: "#69F0AE", fontSize: 10, fontWeight: 700 }}>{selectedNode.xp} XP</span>
                </div>
              </div>

              {/* Descripción */}
              <div className="mb-3">
                <div style={{ color: "#6666AA", fontSize: 9, fontWeight: 700, letterSpacing: 1.5, marginBottom: 4 }}>
                  CONTENIDO
                </div>
                <p style={{ color: "#C5C5DC", fontSize: 12, lineHeight: 1.5 }}>
                  {selectedNode.description}
                </p>
              </div>

              {/* Dimensiones impactadas */}
              {selectedNode.dimensionDeltas.length > 0 && (
                <div className="mb-3">
                  <div style={{ color: "#6666AA", fontSize: 9, fontWeight: 700, letterSpacing: 1.5, marginBottom: 4 }}>
                    IMPACTA
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {selectedNode.dimensionDeltas.map((d) => {
                      const dim = DIMENSION_MAP[d.dimension];
                      const label = dim?.label || d.dimension;
                      return (
                        <span key={d.dimension} className="text-[10px] px-1.5 py-0.5 rounded" style={{
                          background: "rgba(200,169,110,0.12)", color: "#C8A96E",
                        }}>
                          {label} <span style={{ color: "#69F0AE", fontWeight: 600 }}>+{d.delta}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Estado / Acción */}
              {status === "available" && (
                <Button
                  className="w-full h-9 text-xs"
                  style={{ background: pathColor, color: "#fff" }}
                  onClick={() => onCompleteNode(selectedNode)}
                >
                  Comenzar
                </Button>
              )}

              {status === "completed" && (
                <div className="rounded p-3" style={{
                  background: "linear-gradient(135deg, rgba(105,240,174,0.12), rgba(200,169,110,0.08))",
                  border: "1px solid rgba(105,240,174,0.25)",
                }}>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Trophy className="h-3.5 w-3.5" style={{ color: "#FFD700" }} />
                    <span style={{ color: "#69F0AE", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>
                      COMPLETADO
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div>
                      <div style={{ color: "#6666AA", fontSize: 9, letterSpacing: 1 }}>SCORE</div>
                      <div style={{ color: "#FFD700", fontSize: 18, fontWeight: 700, fontFamily: "monospace" }}>
                        100<span style={{ fontSize: 10, color: "#9999BB" }}>/100</span>
                      </div>
                    </div>
                    <div>
                      <div style={{ color: "#6666AA", fontSize: 9, letterSpacing: 1 }}>XP GANADA</div>
                      <div style={{ color: "#69F0AE", fontSize: 18, fontWeight: 700, fontFamily: "monospace" }}>
                        +{selectedNode.xp}
                      </div>
                    </div>
                  </div>
                  <p style={{ color: "#C5C5DC", fontSize: 10, lineHeight: 1.4, fontStyle: "italic" }}>
                    {selectedNode.type === "boss"
                      ? "Superaste el reto y consolidaste el path. ¡Excelente trabajo!"
                      : "Dominaste este módulo. Tu progreso quedó registrado."}
                  </p>
                </div>
              )}

              {status === "locked" && (() => {
                const { phaseLocked, missingNodes } = getMissingRequirements(selectedNode);
                return (
                  <div className="rounded p-2.5" style={{
                    background: "rgba(102,102,170,0.08)",
                    border: "1px dashed rgba(102,102,170,0.3)",
                  }}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <Lock className="h-3 w-3" style={{ color: "#9999BB" }} />
                      <span style={{ color: "#9999BB", fontSize: 10, fontWeight: 600, letterSpacing: 1 }}>
                        BLOQUEADO
                      </span>
                    </div>
                    {phaseLocked && (
                      <p style={{ color: "#9999BB", fontSize: 10, marginBottom: 4 }}>
                        Fase {selectedNode.phase} aún no desbloqueada.
                      </p>
                    )}
                    {missingNodes.length > 0 && (
                      <ul className="space-y-0.5">
                        {missingNodes.slice(0, 4).map((m) => (
                          <li key={m.id} style={{ color: "#E8E8F0", fontSize: 10 }}>• {m.title}</li>
                        ))}
                        {missingNodes.length > 4 && (
                          <li style={{ color: "#6666AA", fontSize: 10 }}>+{missingNodes.length - 4} más</li>
                        )}
                      </ul>
                    )}
                  </div>
                );
              })()}
            </div>
          );
        })() : (
          <div className="h-full flex flex-col items-center justify-center text-center px-6" style={{ color: "#6666AA" }}>
            <Star className="h-8 w-8 mb-3 opacity-30" />
            <p style={{ fontSize: 12, color: "#9999BB", fontWeight: 600, marginBottom: 4 }}>
              Selecciona un nodo
            </p>
            <p className="text-[11px]" style={{ lineHeight: 1.5 }}>
              Toca cualquier nodo del árbol para ver su contenido, duración estimada y recompensas.
            </p>
          </div>
        )}
      </div>

      {/* ─── STATS XP / RACHA / FASE ─── */}
      <div className="border-t p-3 flex-shrink-0" style={{ borderColor: "#1A1A2E", background: "#08080F" }}>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <div style={{ color: "#6666AA", fontSize: 9, textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>
              XP
            </div>
            <div style={{ color: "#C8A96E", fontSize: 16, fontFamily: "monospace", fontWeight: 700 }}>
              {totalXp}
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1" style={{ color: "#6666AA", fontSize: 9, letterSpacing: 1, marginBottom: 2 }}>
              <Flame className="h-2.5 w-2.5" style={{ color: "#FF9800" }} /> RACHA
            </div>
            <div style={{ color: "#FF9800", fontSize: 16, fontWeight: 700 }}>
              {streak}d
            </div>
          </div>
          <div className="text-center">
            <div style={{ color: "#6666AA", fontSize: 9, textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>
              Fase
            </div>
            <div
              className="inline-block px-2 py-0.5 rounded font-bold"
              style={{
                background: hexToRgba(PHASE_COLORS[currentPhase as PhaseKey] || "#666", 0.2),
                color: PHASE_COLORS[currentPhase as PhaseKey] || "#666",
                fontSize: 12,
              }}
            >
              {currentPhase}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
