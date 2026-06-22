import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  RADIAL_NODES, RADIAL_NODE_MAP, ATTR_LABELS, PATH_COLORS_RADIAL,
  getSecretState, isNodeAvailable,
  type RadialNode, type RadialAttr, type RadialPath,
} from "@/data/radialTreeData";
import {
  Flame, HelpCircle, MousePointer, Clock, Zap, Check, Lock, Play,
  RotateCcw, Plus, Minus, Star, Globe, Ghost, Eye, Compass,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useUserExperience } from "@/hooks/useUserExperience";

// ──────────────── Canvas geometry ────────────────
const VIEW_W = 1500;
const VIEW_H = 1300;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2 + 40;
const RING_PHASE_1 = 400;
const RING_PHASE_2 = 700;

// Zoom limits
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 1.5;
const ZOOM_STEP = 0.1;

// Right panel width
const PANEL_W = 340;

function hexToRgba(hex: string, a: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}
const sx = (x: number) => CX + x;
const sy = (y: number) => CY + y;

// ──────────────── Progress hook (localStorage) ────────────────
const LS_KEY = "skillea_radial_progress_v1";

function useRadialProgress() {
  const [completed, setCompleted] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const raw = localStorage.getItem(LS_KEY);
      return new Set(raw ? (JSON.parse(raw) as string[]) : []);
    } catch { return new Set(); }
  });
  useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify([...completed])); } catch {}
  }, [completed]);

  const complete = (id: string) => setCompleted((prev) => {
    const next = new Set(prev);
    next.add(id);
    return next;
  });
  const uncomplete = (id: string) => setCompleted((prev) => {
    const next = new Set(prev);
    next.delete(id);
    return next;
  });
  const reset = () => setCompleted(new Set());
  return { completed, complete, uncomplete, reset };
}

// ──────────────── Node sizing per spec ────────────────
const NODE_SIZE: Record<string, number> = {
  start: 80, normal: 52, notable: 60, boss: 72, secret: 64, legendary: 76,
};

// Center icons per path (for the animated center)
const CENTER_ICONS: Record<RadialPath, LucideIcon> = {
  IDENTITY: Star,
  VANGUARD: Globe,
  GHOST: Ghost,
  ORACLE: Eye,
  SECRET: Compass,
  NONE: Compass,
};

// ──────────────── Tooltip ────────────────
interface TooltipProps {
  node: RadialNode;
  completed: Set<string>;
  screenX: number;
  screenY: number;
  containerW: number;
}
const NodeTooltip: React.FC<TooltipProps> = ({ node, completed, screenX, screenY, containerW }) => {
  const W = 260;
  const showLeft = screenX + W + 24 > containerW;
  const left = showLeft ? screenX - W - 16 : screenX + 16;
  const top = Math.max(12, screenY - 40);
  const secretState = getSecretState(node, completed);
  const isHidden = node.isSecret && secretState !== "unlocked";

  return (
    <div
      style={{
        position: "absolute", left, top, width: W, zIndex: 100,
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: 12,
        boxShadow: "0 12px 36px rgba(15,23,42,0.18)",
        padding: 12,
        pointerEvents: "none",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <div style={{
          width: 30, height: 30, borderRadius: 8,
          background: hexToRgba(node.color, 0.12),
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {isHidden
            ? <HelpCircle size={16} color="#94A3B8" />
            : <node.icon size={16} color={node.color} />}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>
            {isHidden ? "Nodo Secreto" : node.name}
          </div>
          <div style={{ fontSize: 10, color: node.color, fontWeight: 700, letterSpacing: 0.5 }}>
            {node.type.toUpperCase()} · {node.path}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, fontSize: 11 }}>
        <span style={{ color: "#F5A623", fontWeight: 700 }}>⚡ {node.xp} XP</span>
        <span style={{ color: "#94A3B8" }}>⏱ ~{node.timeMin} min</span>
      </div>
      <div style={{ fontSize: 10, color: "#94A3B8", marginTop: 6, fontStyle: "italic" }}>
        Click para ver detalles
      </div>
    </div>
  );
};

// ──────────────── Node visual ────────────────
interface NodeVisualProps {
  node: RadialNode;
  completed: Set<string>;
  available: boolean;
  isSelected: boolean;
  onHover: (n: RadialNode | null, x: number, y: number) => void;
  onClick: (n: RadialNode) => void;
}
const NodeVisual: React.FC<NodeVisualProps> = ({ node, completed, available, isSelected, onHover, onClick }) => {
  const cx = sx(node.x);
  const cy = sy(node.y);
  const isDone = completed.has(node.id);
  const size = NODE_SIZE[node.type];
  const r = size / 2;
  const secretState = node.isSecret ? getSecretState(node, completed) : "unlocked";

  if (secretState === "invisible") return null;

  const isHiddenLocked = node.isSecret && secretState === "visible_locked";
  const color = node.color;

  const shape = node.type === "boss" ? "hex" : "circle";

  let fill = "#FFFFFF";
  let stroke = color;
  let strokeWidth = 2;
  let strokeDash = "none";
  let extraShadow = `0 2px 8px rgba(0,0,0,0.08)`;
  let opacity = 1;
  let iconColor = color;
  let iconOnDark = false;

  if (isHiddenLocked) {
    fill = "#F1F5F9";
    stroke = "#CBD5E1";
    strokeDash = "4 4";
    opacity = 0.6;
    iconColor = "#94A3B8";
  } else if (isDone) {
    fill = hexToRgba(color, 0.15);
    stroke = color;
    extraShadow = `0 2px 10px ${hexToRgba(color, 0.25)}`;
  } else if (node.type === "start") {
    fill = "url(#startGrad)";
    stroke = "#FFFFFF";
    strokeWidth = 3;
    extraShadow = `0 10px 32px rgba(245,166,35,0.5)`;
    iconOnDark = true;
  } else if (node.type === "boss") {
    fill = `url(#bossGrad-${node.path})`;
    stroke = "#F5A623";
    strokeWidth = 3;
    extraShadow = `0 10px 28px rgba(245,166,35,0.4)`;
    iconOnDark = true;
  } else if (node.type === "notable") {
    fill = hexToRgba(color, 0.1);
    extraShadow = `0 4px 14px ${hexToRgba(color, 0.22)}`;
  } else if (node.type === "secret" || node.type === "legendary") {
    fill = `url(#secretGrad-${node.id})`;
    stroke = "#F5A623";
    strokeWidth = 2;
    extraShadow = `0 0 22px rgba(245,166,35,0.45)`;
    iconOnDark = true;
  } else if (!available) {
    fill = "#FFFFFF";
    stroke = "#CBD5E1";
    opacity = 0.55;
    iconColor = "#94A3B8";
  }

  const Icon = node.icon;
  const iconSize = node.type === "start" ? 32 : node.type === "boss" ? 28 : node.type === "legendary" ? 30 : node.type === "notable" || node.type === "secret" ? 24 : 22;

  const hexPoints = (() => {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
    }
    return pts.join(" ");
  })();

  const selectionR = r + 8;

  return (
    <g
      style={{
        cursor: "pointer", opacity,
        filter: `drop-shadow(${extraShadow})`,
        transform: isSelected ? `scale(1.06)` : "scale(1)",
        transformOrigin: `${cx}px ${cy}px`,
        transition: "transform 0.2s ease",
      }}
      onMouseEnter={(e) => onHover(node, e.clientX, e.clientY)}
      onMouseMove={(e) => onHover(node, e.clientX, e.clientY)}
      onMouseLeave={() => onHover(null, 0, 0)}
      onClick={(e) => { e.stopPropagation(); onClick(node); }}
    >
      {/* Selection ring */}
      {isSelected && (
        <circle cx={cx} cy={cy} r={selectionR}
          fill="none" stroke={color} strokeWidth={3}
          strokeDasharray="6 4" opacity={0.85}>
          <animateTransform attributeName="transform" type="rotate"
            from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`}
            dur="14s" repeatCount="indefinite" />
        </circle>
      )}

      {shape === "hex" ? (
        <polygon points={hexPoints} fill={fill} stroke={stroke}
          strokeWidth={strokeWidth} strokeDasharray={strokeDash} />
      ) : (
        <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke}
          strokeWidth={strokeWidth} strokeDasharray={strokeDash} />
      )}

      {node.type === "notable" && !isDone && (
        <text x={cx + r * 0.7} y={cy - r * 0.7} fontSize="14" textAnchor="middle">⭐</text>
      )}

      {node.type === "boss" && (
        <g>
          <rect x={cx - 22} y={cy + r + 4} width={44} height={14} rx={3} fill="#F5A623" />
          <text x={cx} y={cy + r + 14} fontSize="9" fontWeight="800"
            textAnchor="middle" fill="#FFFFFF" letterSpacing="1">BOSS</text>
        </g>
      )}

      <foreignObject x={cx - iconSize / 2} y={cy - iconSize / 2} width={iconSize} height={iconSize}
        style={{ pointerEvents: "none" }}>
        <div style={{ width: iconSize, height: iconSize, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isHiddenLocked
            ? <HelpCircle size={iconSize} color="#94A3B8" strokeWidth={2.2} />
            : <Icon size={iconSize} color={iconOnDark ? "#FFFFFF" : iconColor} strokeWidth={2.2} />}
        </div>
      </foreignObject>

      {isDone && (
        <g>
          <circle cx={cx + r * 0.75} cy={cy - r * 0.75} r={9} fill={color} stroke="#FFFFFF" strokeWidth={2} />
          <path d={`M ${cx + r * 0.75 - 4} ${cy - r * 0.75} l 3 3 l 6 -6`}
            stroke="#FFFFFF" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {!isHiddenLocked && (
        <text x={cx} y={cy + r + (node.type === "boss" ? 32 : 18)} textAnchor="middle"
          fontSize={node.type === "start" || node.type === "boss" || node.type === "legendary" ? 13 : 11}
          fontWeight={node.type === "start" || node.type === "boss" ? 700 : 600}
          fill="#0F172A" style={{ pointerEvents: "none" }}>
          {node.name}
        </text>
      )}
    </g>
  );
};

// ──────────────── Center animated icon overlay ────────────────
interface CenterOverlayProps {
  selectedNode: RadialNode | null;
  containerSize: { w: number; h: number };
}
const CenterOverlay: React.FC<CenterOverlayProps> = ({ selectedNode, containerSize }) => {
  if (!selectedNode || selectedNode.id === "F0") return null;
  const path = selectedNode.path;
  const ActiveIcon = CENTER_ICONS[path] ?? CENTER_ICONS.NONE;
  const color = PATH_COLORS_RADIAL[path] ?? "#F5A623";

  // Compute on-screen position of the center node (F0 is at svg CX,CY)
  const scale = Math.min(containerSize.w / VIEW_W, containerSize.h / VIEW_H);
  const offsetX = (containerSize.w - VIEW_W * scale) / 2;
  const offsetY = (containerSize.h - VIEW_H * scale) / 2;
  const screenX = CX * scale + offsetX;
  const screenY = CY * scale + offsetY;
  const ringSize = 110;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: screenX - ringSize / 2,
          top: screenY - ringSize / 2,
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border: `2px solid ${color}`,
          pointerEvents: "none",
          animation: "pulseRing 2.2s ease-in-out infinite",
          zIndex: 25,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: screenX - 18,
          top: screenY - 18,
          width: 36,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          animation: "slowSpin 12s linear infinite",
          zIndex: 26,
        }}
      >
        <ActiveIcon size={28} color={color} strokeWidth={2} />
      </div>
    </>
  );
};

// ──────────────── Right Panel ────────────────
interface RightPanelProps {
  selectedNode: RadialNode | null;
  completed: Set<string>;
  onClose: () => void;
  onStart: (n: RadialNode) => void;
  onReview: (n: RadialNode) => void;
}
const RightPanel: React.FC<RightPanelProps> = ({ selectedNode, completed, onClose, onStart, onReview }) => {
  return (
    <div
      style={{
        position: "absolute", top: 0, right: 0, bottom: 64,
        width: PANEL_W,
        background: "#FFFFFF",
        borderLeft: "1px solid #E2E8F0",
        boxShadow: "-8px 0 24px rgba(15,23,42,0.04)",
        display: "flex", flexDirection: "column",
        zIndex: 40,
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      {!selectedNode && (
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: 28, textAlign: "center", gap: 14,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, background: "#F8FAFC",
            border: "1px solid #E2E8F0",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <MousePointer size={22} color="#CBD5E1" />
          </div>
          <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5, maxWidth: 220 }}>
            Haz click en cualquier nodo del mapa para ver sus detalles
          </p>
        </div>
      )}

      {selectedNode && (() => {
        const pathColor = selectedNode.color;
        const secretState = selectedNode.isSecret ? getSecretState(selectedNode, completed) : "unlocked";
        const isHidden = selectedNode.isSecret && secretState !== "unlocked";
        const isDone = completed.has(selectedNode.id);
        const isAvailable = isNodeAvailable(selectedNode, completed);
        const status: "completed" | "available" | "locked" =
          isDone ? "completed" : isAvailable ? "available" : "locked";

        return (
          <>
            {/* Color banner */}
            <div style={{ height: 6, background: pathColor }} />

            {/* Header */}
            <div style={{ padding: "16px 18px 14px", borderBottom: "1px solid #F1F5F9" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: 0.5,
                    background: hexToRgba(pathColor, 0.10),
                    color: pathColor,
                    border: `1px solid ${hexToRgba(pathColor, 0.25)}`,
                    borderRadius: 4, padding: "2px 7px",
                  }}>
                    {selectedNode.path}
                  </span>
                  {selectedNode.type === "boss" && (
                    <span style={{
                      fontSize: 10, fontWeight: 700,
                      background: "#FFFBEB", color: "#D97706",
                      border: "1px solid #FDE68A",
                      borderRadius: 4, padding: "2px 7px",
                    }}>👑 BOSS</span>
                  )}
                  {selectedNode.type === "notable" && (
                    <span style={{
                      fontSize: 10, fontWeight: 700,
                      background: "#F8FAFC", color: "#475569",
                      border: "1px solid #E2E8F0",
                      borderRadius: 4, padding: "2px 7px",
                    }}>⭐ Notable</span>
                  )}
                  {(selectedNode.type === "secret" || selectedNode.type === "legendary") && (
                    <span style={{
                      fontSize: 10, fontWeight: 700,
                      background: "#FFF7ED", color: "#D97706",
                      border: "1px solid #FDE68A",
                      borderRadius: 4, padding: "2px 7px",
                    }}>✦ Secreto</span>
                  )}
                </div>
                <button onClick={onClose} aria-label="Cerrar"
                  style={{ background: "transparent", border: "none", color: "#94A3B8", cursor: "pointer", padding: 2 }}>
                  ✕
                </button>
              </div>

              <h3 style={{
                fontSize: 17, fontWeight: 700, color: "#0F172A",
                marginBottom: 8, lineHeight: 1.3,
              }}>
                {isHidden ? "Nodo Secreto" : selectedNode.name}
              </h3>

              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#F5A623", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Zap size={12} /> {selectedNode.xp} XP
                </span>
                <span style={{ fontSize: 12, color: "#94A3B8", display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <Clock size={12} /> ~{selectedNode.timeMin} min
                </span>
              </div>
            </div>

            {/* Scroll content */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px" }}>
              {isHidden ? (
                <div style={{
                  background: "#F8FAFC", border: "1px solid #E2E8F0",
                  borderRadius: 10, padding: 14, textAlign: "center",
                }}>
                  <HelpCircle size={22} color="#CBD5E1" style={{ marginBottom: 6 }} />
                  <div style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>
                    Completa los requisitos para revelar este nodo secreto.
                  </div>
                </div>
              ) : (
                <>
                  <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.6, marginBottom: 18 }}>
                    {selectedNode.description}
                  </p>

                  {Object.keys(selectedNode.attributes).length > 0 && (
                    <div style={{ marginBottom: 18 }}>
                      <div style={{
                        fontSize: 10, fontWeight: 700, color: "#94A3B8",
                        textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10,
                      }}>
                        Atributos que desarrollas
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                        {(Object.entries(selectedNode.attributes) as [RadialAttr, number][]).map(([k, v]) => (
                          <div key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 11, color: "#475569", width: 130, flexShrink: 0 }}>
                              {ATTR_LABELS[k]}
                            </span>
                            <div style={{ flex: 1, height: 5, background: "#F1F5F9", borderRadius: 3, overflow: "hidden" }}>
                              <div style={{
                                width: `${Math.min(100, v * 12)}%`, height: "100%",
                                background: pathColor, borderRadius: 3,
                              }} />
                            </div>
                            <span style={{ fontSize: 11, fontWeight: 700, color: pathColor, width: 24, textAlign: "right" }}>
                              +{v}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedNode.type === "boss" && selectedNode.traitName && (
                    <div style={{
                      background: "#FFFBEB", border: "1px solid #FDE68A",
                      borderRadius: 10, padding: 12, marginBottom: 18,
                    }}>
                      <div style={{
                        fontSize: 10, fontWeight: 700, color: "#D97706",
                        textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6,
                      }}>
                        👑 Trait Permanente
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A", marginBottom: 3 }}>
                        {selectedNode.traitName}
                      </div>
                      {selectedNode.traitEffect && (
                        <div style={{ fontSize: 12, color: "#92400E" }}>
                          {selectedNode.traitEffect}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer CTA */}
            <div style={{ padding: 14, borderTop: "1px solid #F1F5F9", background: "#FAFBFC" }}>
              {status === "available" && !isHidden && (
                <button
                  onClick={() => onStart(selectedNode)}
                  style={{
                    width: "100%", padding: 12,
                    background: pathColor, color: "#FFFFFF",
                    border: "none", borderRadius: 10,
                    fontSize: 14, fontWeight: 700,
                    cursor: "pointer", transition: "opacity 0.2s",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", gap: 8,
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.opacity = "0.88")}
                  onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  <Play size={15} fill="#FFFFFF" />
                  {selectedNode.type === "boss" ? "Enfrentar Boss" : "Comenzar Módulo"}
                </button>
              )}

              {status === "completed" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{
                    background: "#ECFDF5", border: "1px solid #A7F3D0",
                    borderRadius: 8, padding: "8px 12px",
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <Check size={15} color="#10B981" strokeWidth={3} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#065F46" }}>
                      Módulo completado
                    </span>
                  </div>
                  <button
                    onClick={() => onReview(selectedNode)}
                    style={{
                      width: "100%", padding: 11,
                      background: "transparent", color: pathColor,
                      border: `1px solid ${hexToRgba(pathColor, 0.35)}`,
                      borderRadius: 10,
                      fontSize: 13, fontWeight: 600,
                      cursor: "pointer", transition: "background 0.2s",
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.background = hexToRgba(pathColor, 0.06))}
                    onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    Marcar como no completado
                  </button>
                </div>
              )}

              {status === "locked" && (
                <div style={{
                  background: "#F8FAFC", border: "1px solid #E2E8F0",
                  borderRadius: 10, padding: 12, textAlign: "center",
                }}>
                  <Lock size={16} color="#CBD5E1" style={{ marginBottom: 6 }} />
                  <div style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.4 }}>
                    Completa los módulos anteriores para desbloquear este nodo
                  </div>
                </div>
              )}
            </div>
          </>
        );
      })()}
    </div>
  );
};

// ──────────────── Main view ────────────────
interface RadialTreeViewProps {
  onClose?: () => void;
}

const RadialTreeView: React.FC<RadialTreeViewProps> = () => {
  const { user } = useAuth();
  const { data: exp } = useUserExperience(user?.id);
  const { completed, complete, uncomplete, reset } = useRadialProgress();

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 1200, h: 800 });
  const [hovered, setHovered] = useState<{ node: RadialNode; x: number; y: number } | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 }); // in SVG units
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; panX: number; panY: number; moved: boolean } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(() => {
      if (containerRef.current) {
        setContainerSize({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight,
        });
      }
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // Base scale: how SVG units map to screen px (preserveAspectRatio meet)
  const baseScale = Math.min(containerSize.w / VIEW_W, containerSize.h / VIEW_H) || 1;

  // Mouse wheel zoom (attached to svg)
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
      setZoom((prev) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(prev + delta).toFixed(2))));
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)));
  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2)));
  const zoomReset = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  // Pan handlers (svg background only)
  const handleSvgMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    // Only start pan if pressing on empty background (not on a node <g>)
    const target = e.target as Element;
    if (target.closest("[data-skill-node]")) return;
    setIsDragging(true);
    dragRef.current = { startX: e.clientX, startY: e.clientY, panX: pan.x, panY: pan.y, moved: false };
  };
  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging || !dragRef.current) return;
    const dx = (e.clientX - dragRef.current.startX) / baseScale;
    const dy = (e.clientY - dragRef.current.startY) / baseScale;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragRef.current.moved = true;
    setPan({ x: dragRef.current.panX + dx, y: dragRef.current.panY + dy });
  };
  const handleSvgMouseUp = () => {
    setIsDragging(false);
  };
  const handleBgClick = (e: React.MouseEvent) => {
    // If we just dragged, swallow the click
    if (dragRef.current?.moved) {
      dragRef.current = null;
      return;
    }
    closePanel();
  };

  // SVG coords -> screen px, accounting for pan/zoom transform applied around (CX, CY)
  const screenFromSvg = (svgX: number, svgY: number) => {
    const tx = (svgX - CX) * zoom + CX + pan.x;
    const ty = (svgY - CY) * zoom + CY + pan.y;
    const offsetX = (containerSize.w - VIEW_W * baseScale) / 2;
    const offsetY = (containerSize.h - VIEW_H * baseScale) / 2;
    return { x: tx * baseScale + offsetX, y: ty * baseScale + offsetY };
  };

  const handleNodeClick = (n: RadialNode) => {
    setSelectedNodeId(n.id);
    setPanelOpen(true);
  };

  const closePanel = () => {
    setSelectedNodeId(null);
    setPanelOpen(false);
  };

  const handleStart = (n: RadialNode) => {
    if (!isNodeAvailable(n, completed)) return;
    complete(n.id);
  };
  const handleReview = (n: RadialNode) => {
    uncomplete(n.id);
  };

  const selectedNode = selectedNodeId ? RADIAL_NODE_MAP[selectedNodeId] ?? null : null;

  // Stats
  const totalNodes = RADIAL_NODES.filter((n) => !n.isSecret).length;
  const completedCount = [...completed].filter((id) => !RADIAL_NODE_MAP[id]?.isSecret).length;
  const unlockedSecrets = [...completed].filter((id) => RADIAL_NODE_MAP[id]?.isSecret).length;
  const level = exp?.level ?? 1;
  const xpInto = exp?.currentXP ?? 0;
  const xpSpan = Math.max(1, exp?.xpToNextLevel ?? 100);
  const xpPct = Math.min(100, Math.round((xpInto / xpSpan) * 100));
  const streak = 0;

  const connections = useMemo(() => {
    const out: Array<{
      key: string; x1: number; y1: number; x2: number; y2: number;
      state: "base" | "active" | "done" | "cross"; color: string; color2?: string;
    }> = [];
    RADIAL_NODES.forEach((n) => {
      n.unlocks.forEach((targetId) => {
        const t = RADIAL_NODE_MAP[targetId];
        if (!t) return;
        if (t.isSecret && getSecretState(t, completed) === "invisible") return;
        const fromDone = completed.has(n.id);
        const toDone = completed.has(t.id);
        const isCross = t.isSecret;
        let state: "base" | "active" | "done" | "cross" = "base";
        if (toDone && fromDone) state = "done";
        else if (fromDone) state = isCross ? "cross" : "active";
        else if (isCross) state = "cross";
        out.push({
          key: `${n.id}->${t.id}`,
          x1: sx(n.x), y1: sy(n.y), x2: sx(t.x), y2: sy(t.y),
          state, color: n.color, color2: t.color,
        });
      });
    });
    return out;
  }, [completed]);

  const availability = useMemo(() => {
    const m: Record<string, boolean> = {};
    RADIAL_NODES.forEach((n) => { m[n.id] = isNodeAvailable(n, completed); });
    return m;
  }, [completed]);

  const tooltipScreen = hovered ? screenFromSvg(
    sx(hovered.node.x) + NODE_SIZE[hovered.node.type] / 2,
    sy(hovered.node.y),
  ) : null;

  // Right-panel open state is user-controlled, not viewport-locked
  const canvasRightOffset = panelOpen ? PANEL_W : 0;

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: "#F8FAFC" }}>
      {/* Local keyframes */}
      <style>{`
        @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulseRing {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.14); opacity: 0.15; }
        }
        @keyframes dashFlow { to { stroke-dashoffset: -20; } }
        .conn-active { animation: dashFlow 1.5s linear infinite; }
      `}</style>

      {/* Quadrant background tint (fills full canvas regardless of zoom/pan) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          right: canvasRightOffset,
          bottom: 64,
          background: `
            linear-gradient(to right,
              ${hexToRgba(PATH_COLORS_RADIAL.IDENTITY, 0.04)} 0 50%,
              ${hexToRgba(PATH_COLORS_RADIAL.VANGUARD, 0.04)} 50% 100%),
            linear-gradient(to right,
              ${hexToRgba(PATH_COLORS_RADIAL.GHOST, 0.04)} 0 50%,
              ${hexToRgba(PATH_COLORS_RADIAL.ORACLE, 0.04)} 50% 100%)
          `,
          backgroundSize: "100% 50%, 100% 50%",
          backgroundPosition: "top, bottom",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          right: canvasRightOffset,
          bottom: 64,
          backgroundImage: "radial-gradient(circle, #CBD5E1 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Canvas */}
      <div
        ref={containerRef}
        className="absolute"
        style={{ top: 0, left: 0, right: canvasRightOffset, bottom: 64 }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
          style={{ display: "block", cursor: isDragging ? "grabbing" : "grab" }}
          onMouseDown={handleSvgMouseDown}
          onMouseMove={handleSvgMouseMove}
          onMouseUp={handleSvgMouseUp}
          onMouseLeave={handleSvgMouseUp}
          onClick={handleBgClick}
        >
          <defs>
            <radialGradient id="startGrad">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
            {(["IDENTITY", "VANGUARD", "GHOST", "ORACLE"] as const).map((p) => {
              const c = PATH_COLORS_RADIAL[p];
              return (
                <linearGradient key={p} id={`bossGrad-${p}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={c} />
                  <stop offset="100%" stopColor={hexToRgba(c, 0.7)} />
                </linearGradient>
              );
            })}
            {RADIAL_NODES.filter((n) => n.isSecret).map((n) => (
              <linearGradient key={n.id} id={`secretGrad-${n.id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={n.color} />
                <stop offset="100%" stopColor="#F5A623" />
              </linearGradient>
            ))}
          </defs>

          {/* Zoom + pan group (centered around CX,CY) */}
          <g
            transform={`translate(${pan.x}, ${pan.y}) translate(${CX}, ${CY}) scale(${zoom}) translate(${-CX}, ${-CY})`}
            style={{ transition: isDragging ? "none" : "transform 0.15s ease-out" }}
          >
            {/* Quadrant zones now rendered as full-canvas DOM background (see wrapper) */}


            <circle cx={CX} cy={CY} r={RING_PHASE_1} fill="none"
              stroke="rgba(15,23,42,0.10)" strokeWidth={1.5} strokeDasharray="8 8" />
            <circle cx={CX} cy={CY} r={RING_PHASE_2} fill="none"
              stroke="rgba(15,23,42,0.06)" strokeWidth={1.5} strokeDasharray="8 8" />
            <text x={CX + 8} y={CY - RING_PHASE_1 - 8} fontSize="11" fontWeight="700"
              fill="#94A3B8" letterSpacing="1.5">FASE 1</text>
            <text x={CX + 8} y={CY - RING_PHASE_2 - 8} fontSize="11" fontWeight="700"
              fill="#CBD5E1" letterSpacing="1.5">FASE 2 · LVL 15+</text>

            {([
              { p: "IDENTITY", x: CX - 320, y: CY - 360 },
              { p: "VANGUARD", x: CX + 320, y: CY - 360 },
              { p: "GHOST", x: CX - 320, y: CY + 380 },
              { p: "ORACLE", x: CX + 320, y: CY + 380 },
            ] as const).map(({ p, x, y }) => (
              <text key={p} x={x} y={y} fontSize="18" fontWeight="800"
                fill={hexToRgba(PATH_COLORS_RADIAL[p], 0.45)} textAnchor="middle"
                letterSpacing="3">{p}</text>
            ))}

            {connections.map((c) => {
              const stroke = c.state === "done" ? c.color
                : c.state === "cross" ? (c.color2 ?? c.color)
                : c.state === "active" ? c.color
                : "#E2E8F0";
              const sw = c.state === "done" ? 3 : 2;
              const dash = c.state === "done" ? "none"
                : c.state === "active" ? "8 4"
                : c.state === "cross" ? "4 4"
                : "6 4";
              const opacity = c.state === "done" ? 0.85 : c.state === "active" ? 0.6
                : c.state === "cross" ? 0.55 : 0.7;
              return (
                <line key={c.key} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}
                  stroke={stroke} strokeWidth={sw} strokeDasharray={dash}
                  opacity={opacity}
                  className={c.state === "active" ? "conn-active" : ""} />
              );
            })}

            {RADIAL_NODES.map((n) => {
              if (n.id === "F0") {
                const isSel = selectedNodeId === n.id;
                const accent = isSel ? "#2563EB" : "#F5A623";
                return (
                  <g
                    key={n.id}
                    data-skill-node="true"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => { e.stopPropagation(); handleNodeClick(n); }}
                    onMouseEnter={() => setHovered({ node: n, x: 0, y: 0 })}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Outer pulsing ring */}
                    <circle cx={CX} cy={CY} r={50} fill="none" stroke={accent} strokeWidth={2}>
                      <animate attributeName="r" values="48;64;48" dur="2.2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.55;0.1;0.55" dur="2.2s" repeatCount="indefinite" />
                    </circle>
                    {/* Dashed mid ring */}
                    <circle cx={CX} cy={CY} r={40} fill="none" stroke={accent} strokeWidth={1.5}
                      opacity={0.35} strokeDasharray="4 6" />
                    {/* Solid core */}
                    <circle cx={CX} cy={CY} r={26} fill="#FFFFFF" stroke={accent} strokeWidth={2.5} />
                    {/* Spinning compass icon */}
                    <foreignObject x={CX - 20} y={CY - 20} width={40} height={40} style={{ pointerEvents: "none" }}>
                      <div style={{
                        width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
                        animation: "slowSpin 12s linear infinite",
                      }}>
                        <Compass size={28} color={accent} strokeWidth={2.2} />
                      </div>
                    </foreignObject>
                    <text x={CX} y={CY + 56} textAnchor="middle" fontSize="12" fontWeight={700} fill="#0F172A">
                      {n.name}
                    </text>
                  </g>
                );
              }
              return (
                <g key={n.id} data-skill-node="true">
                  <NodeVisual
                    node={n}
                    completed={completed}
                    available={availability[n.id]}
                    isSelected={selectedNodeId === n.id}
                    onHover={(node) => {
                      if (!node) setHovered(null);
                      else setHovered({ node, x: 0, y: 0 });
                    }}
                    onClick={handleNodeClick}
                  />
                </g>
              );
            })}
          </g>
        </svg>


        {hovered && tooltipScreen && (
          <NodeTooltip
            node={hovered.node}
            completed={completed}
            screenX={tooltipScreen.x}
            screenY={tooltipScreen.y}
            containerW={containerSize.w}
          />
        )}
      </div>


      {/* Zoom controls — bottom-left, above XP bar */}
      <div
        className="absolute z-30"
        style={{
          bottom: 80, left: 16,
          display: "flex", flexDirection: "column", gap: 4,
        }}
      >
        <button onClick={zoomIn} disabled={zoom >= MAX_ZOOM}
          style={{
            width: 36, height: 36,
            background: "#FFFFFF", border: "1px solid #E2E8F0",
            borderRadius: 8, fontSize: 18, fontWeight: 300,
            cursor: zoom >= MAX_ZOOM ? "not-allowed" : "pointer",
            color: zoom >= MAX_ZOOM ? "#CBD5E1" : "#475569",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)", transition: "all 0.15s",
          }}>
          <Plus size={16} />
        </button>
        <button onClick={zoomReset}
          title="Centrar y restablecer zoom"
          style={{
            width: 36, height: 28,
            background: "#F8FAFC", border: "1px solid #E2E8F0",
            borderRadius: 6, fontSize: 11, fontWeight: 700, color: "#64748B",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          {Math.round(zoom * 100)}%
        </button>
        <button onClick={zoomOut} disabled={zoom <= MIN_ZOOM}
          style={{
            width: 36, height: 36,
            background: "#FFFFFF", border: "1px solid #E2E8F0",
            borderRadius: 8, fontSize: 18, fontWeight: 300,
            cursor: zoom <= MIN_ZOOM ? "not-allowed" : "pointer",
            color: zoom <= MIN_ZOOM ? "#CBD5E1" : "#475569",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 1px 4px rgba(0,0,0,0.08)", transition: "all 0.15s",
          }}>
          <Minus size={16} />
        </button>
      </div>


      <button onClick={reset}
        className="absolute top-3 z-30 px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5"
        style={{
          right: canvasRightOffset + 12,
          background: "#FFFFFF", border: "1px solid #E2E8F0", color: "#475569",
        }}>
        <RotateCcw size={12} /> Reiniciar progreso
      </button>

      {/* Right Panel */}
      {panelOpen && (
        <RightPanel
          selectedNode={selectedNode}
          completed={completed}
          onClose={closePanel}
          onStart={handleStart}
          onReview={handleReview}
        />
      )}

      {/* XP / Stats bar */}
      <div
        className="absolute bottom-0 left-0 right-0 z-30"
        style={{
          height: 64,
          background: "rgba(255,255,255,0.96)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderTop: "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: "linear-gradient(135deg,#F5A623,#D97706)",
            color: "#FFFFFF", fontWeight: 800, fontSize: 14,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>{level}</div>
          <div style={{ lineHeight: 1.1 }}>
            <div style={{ fontSize: 10, color: "#94A3B8", letterSpacing: 0.5, fontWeight: 600 }}>NIVEL</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>{level}</div>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 120 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: "#94A3B8" }}>{xpInto} / {xpSpan} XP</span>
            <span style={{ fontSize: 11, color: "#F5A623", fontWeight: 700 }}>{xpPct}%</span>
          </div>
          <div style={{ height: 6, background: "#F1F5F9", borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${xpPct}%`,
              background: "linear-gradient(to right,#F5A623,#D97706)",
              borderRadius: 3, transition: "width 0.6s ease",
            }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, flexShrink: 0 }}>
          <div
            title={`Nodos completados: ${completedCount} de ${totalNodes} habilidades desbloqueadas en tu árbol.`}
            style={{ textAlign: "center", cursor: "help" }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: "#10B981" }}>
              {completedCount}<span style={{ color: "#94A3B8", fontWeight: 500 }}>/{totalNodes}</span>
            </div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Nodos</div>
          </div>
          <div
            title={`Secretos descubiertos: ${unlockedSecrets}. Nodos ocultos que se revelan al cumplir requisitos especiales.`}
            style={{ textAlign: "center", cursor: "help" }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: "#7C3AED" }}>{unlockedSecrets}</div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Secretos</div>
          </div>
          <div
            title={`Racha actual: ${streak} día${(streak as number) === 1 ? "" : "s"} consecutivo${(streak as number) === 1 ? "" : "s"} de actividad. ¡No la pierdas!`}
            style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", cursor: "help" }}
          >
            <div style={{ fontSize: 14, fontWeight: 700, color: "#F5A623", display: "flex", alignItems: "center", gap: 4 }}>
              {streak}<Flame size={14} />
            </div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Racha</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadialTreeView;
