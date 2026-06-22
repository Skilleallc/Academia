import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  RADIAL_NODES, RADIAL_NODE_MAP, ATTR_LABELS, PATH_COLORS_RADIAL,
  getSecretState, isNodeAvailable,
  type RadialNode, type RadialAttr,
} from "@/data/radialTreeData";
import { Flame, HelpCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useUserExperience } from "@/hooks/useUserExperience";

// ──────────────── Canvas geometry ────────────────
const VIEW_W = 1500;
const VIEW_H = 1300;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2 + 40;
const RING_PHASE_1 = 400;
const RING_PHASE_2 = 700;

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

  const toggle = (id: string) => setCompleted((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const reset = () => setCompleted(new Set());
  return { completed, toggle, reset };
}

// ──────────────── Node sizing per spec ────────────────
const NODE_SIZE: Record<string, number> = {
  start: 80, normal: 52, notable: 60, boss: 72, secret: 64, legendary: 76,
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
  const W = 280;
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
        padding: 16,
        pointerEvents: "none",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: hexToRgba(node.color, 0.12),
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {isHidden
            ? <HelpCircle size={18} color="#94A3B8" />
            : <node.icon size={18} color={node.color} />}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>
            {isHidden ? "Nodo Secreto" : node.name}
          </div>
          <div style={{ fontSize: 10, color: node.color, fontWeight: 700, letterSpacing: 0.5 }}>
            {node.type.toUpperCase()} · {node.path}
          </div>
        </div>
      </div>

      {!isHidden && (
        <p style={{ fontSize: 12, color: "#475569", marginBottom: 12, lineHeight: 1.5 }}>
          {node.description}
        </p>
      )}

      {!isHidden && Object.keys(node.attributes).length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{
            fontSize: 10, fontWeight: 700, color: "#94A3B8",
            textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8,
          }}>Atributos que ganás</div>
          {(Object.entries(node.attributes) as [RadialAttr, number][]).map(([k, v]) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: "#475569", width: 120 }}>{ATTR_LABELS[k]}</span>
              <div style={{ flex: 1, height: 4, background: "#F1F5F9", borderRadius: 2 }}>
                <div style={{
                  width: `${Math.min(100, v * 12)}%`, height: "100%",
                  background: node.color, borderRadius: 2,
                }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: node.color }}>+{v}</span>
            </div>
          ))}
        </div>
      )}

      {!isHidden && node.type === "boss" && node.traitName && (
        <div style={{
          background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 8,
          padding: 10, marginBottom: 12,
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#D97706", marginBottom: 4 }}>
            👑 TRAIT PERMANENTE
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>{node.traitName}</div>
          {node.traitEffect && (
            <div style={{ fontSize: 11, color: "#475569" }}>{node.traitEffect}</div>
          )}
        </div>
      )}

      {node.isSecret && (
        <div style={{ marginBottom: 12 }}>
          <div style={{
            fontSize: 10, fontWeight: 700, color: "#94A3B8",
            textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6,
          }}>Requisitos para desbloquear</div>
          {node.requires.map((reqId) => {
            const done = completed.has(reqId);
            const ref = RADIAL_NODE_MAP[reqId];
            return (
              <div key={reqId} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span style={{ color: done ? "#10B981" : "#CBD5E1", fontSize: 13, width: 14 }}>
                  {done ? "✓" : "○"}
                </span>
                <span style={{ fontSize: 12, color: done ? "#0F172A" : "#94A3B8" }}>
                  {ref?.name ?? reqId}
                </span>
              </div>
            );
          })}
        </div>
      )}

      <div style={{
        display: "flex", gap: 12, paddingTop: 10, borderTop: "1px solid #F1F5F9",
      }}>
        <span style={{ fontSize: 12, color: "#F5A623", fontWeight: 700 }}>⚡ {node.xp} XP</span>
        <span style={{ fontSize: 12, color: "#94A3B8" }}>⏱ ~{node.timeMin} min</span>
      </div>
    </div>
  );
};

// ──────────────── Node visual (renders a single node group) ────────────────
interface NodeVisualProps {
  node: RadialNode;
  completed: Set<string>;
  available: boolean;
  onHover: (n: RadialNode | null, x: number, y: number) => void;
  onClick: (n: RadialNode) => void;
}
const NodeVisual: React.FC<NodeVisualProps> = ({ node, completed, available, onHover, onClick }) => {
  const cx = sx(node.x);
  const cy = sy(node.y);
  const isDone = completed.has(node.id);
  const size = NODE_SIZE[node.type];
  const r = size / 2;
  const secretState = node.isSecret ? getSecretState(node, completed) : "unlocked";

  // Hidden secret → don't render at all
  if (secretState === "invisible") return null;

  const isHiddenLocked = node.isSecret && secretState === "visible_locked";
  const color = node.color;

  // Build shape: hexagon for boss, circle otherwise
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
    // unlocked secret/legendary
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

  return (
    <g
      style={{ cursor: "pointer", opacity, filter: `drop-shadow(${extraShadow})` }}
      onMouseEnter={(e) => onHover(node, e.clientX, e.clientY)}
      onMouseMove={(e) => onHover(node, e.clientX, e.clientY)}
      onMouseLeave={() => onHover(null, 0, 0)}
      onClick={() => onClick(node)}
    >
      {shape === "hex" ? (
        <polygon points={hexPoints} fill={fill} stroke={stroke}
          strokeWidth={strokeWidth} strokeDasharray={strokeDash} />
      ) : (
        <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke}
          strokeWidth={strokeWidth} strokeDasharray={strokeDash} />
      )}

      {/* Notable star badge */}
      {node.type === "notable" && !isDone && (
        <text x={cx + r * 0.7} y={cy - r * 0.7} fontSize="14" textAnchor="middle">⭐</text>
      )}

      {/* Boss "BOSS" badge below */}
      {node.type === "boss" && (
        <g>
          <rect x={cx - 22} y={cy + r + 4} width={44} height={14} rx={3}
            fill="#F5A623" />
          <text x={cx} y={cy + r + 14} fontSize="9" fontWeight="800"
            textAnchor="middle" fill="#FFFFFF" letterSpacing="1">BOSS</text>
        </g>
      )}

      {/* Icon */}
      <foreignObject x={cx - iconSize / 2} y={cy - iconSize / 2} width={iconSize} height={iconSize}
        style={{ pointerEvents: "none" }}>
        <div style={{ width: iconSize, height: iconSize, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isHiddenLocked
            ? <HelpCircle size={iconSize} color="#94A3B8" strokeWidth={2.2} />
            : <Icon size={iconSize} color={iconOnDark ? "#FFFFFF" : iconColor} strokeWidth={2.2} />}
        </div>
      </foreignObject>

      {/* Completed check overlay */}
      {isDone && (
        <g>
          <circle cx={cx + r * 0.75} cy={cy - r * 0.75} r={9} fill={color} stroke="#FFFFFF" strokeWidth={2} />
          <path d={`M ${cx + r * 0.75 - 4} ${cy - r * 0.75} l 3 3 l 6 -6`}
            stroke="#FFFFFF" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {/* Name label below */}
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

// ──────────────── Main view ────────────────
interface RadialTreeViewProps {
  onClose?: () => void;
}

const RadialTreeView: React.FC<RadialTreeViewProps> = () => {
  const { user } = useAuth();
  const { data: exp } = useUserExperience(user?.id);
  const { completed, toggle, reset } = useRadialProgress();

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ w: 1200, h: 800 });
  const [hovered, setHovered] = useState<{ node: RadialNode; x: number; y: number } | null>(null);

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

  // Map screen pixel coords from SVG viewBox space
  const screenFromSvg = (svgX: number, svgY: number) => {
    const scale = Math.min(containerSize.w / VIEW_W, containerSize.h / VIEW_H);
    const offsetX = (containerSize.w - VIEW_W * scale) / 2;
    const offsetY = (containerSize.h - VIEW_H * scale) / 2;
    return { x: svgX * scale + offsetX, y: svgY * scale + offsetY };
  };

  const handleNodeClick = (n: RadialNode) => {
    const available = isNodeAvailable(n, completed);
    if (!available) return;
    toggle(n.id);
  };

  // Stats
  const totalNodes = RADIAL_NODES.filter((n) => !n.isSecret).length;
  const completedCount = [...completed].filter((id) => !RADIAL_NODE_MAP[id]?.isSecret).length;
  const unlockedSecrets = [...completed].filter((id) => RADIAL_NODE_MAP[id]?.isSecret).length;
  const level = exp?.level ?? 1;
  const xpInto = exp?.currentXP ?? 0;
  const xpSpan = Math.max(1, exp?.xpToNextLevel ?? 100);
  const xpPct = Math.min(100, Math.round((xpInto / xpSpan) * 100));
  const streak = 0; // Hooked up later; not in useUserExperience

  // Pre-compute connections
  const connections = useMemo(() => {
    const out: Array<{
      key: string; x1: number; y1: number; x2: number; y2: number;
      state: "base" | "active" | "done" | "cross"; color: string; color2?: string;
    }> = [];
    RADIAL_NODES.forEach((n) => {
      n.unlocks.forEach((targetId) => {
        const t = RADIAL_NODE_MAP[targetId];
        if (!t) return;
        // Hide connection if target is invisible secret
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

  // Pre-compute availability map
  const availability = useMemo(() => {
    const m: Record<string, boolean> = {};
    RADIAL_NODES.forEach((n) => { m[n.id] = isNodeAvailable(n, completed); });
    return m;
  }, [completed]);

  const tooltipScreen = hovered ? screenFromSvg(sx(hovered.node.x) + NODE_SIZE[hovered.node.type] / 2,
    sy(hovered.node.y)) : null;

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: "#F8FAFC" }}>
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #CBD5E1 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* SVG canvas */}
      <div ref={containerRef} className="absolute inset-0" style={{ paddingBottom: 64 }}>
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full"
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
            <style>{`
              @keyframes dashFlow { to { stroke-dashoffset: -20; } }
              .conn-active { animation: dashFlow 1.5s linear infinite; }
            `}</style>
          </defs>

          {/* Quadrant zones */}
          <rect x={0} y={0} width={CX} height={CY}
            fill={hexToRgba(PATH_COLORS_RADIAL.IDENTITY, 0.04)} />
          <rect x={CX} y={0} width={CX} height={CY}
            fill={hexToRgba(PATH_COLORS_RADIAL.VANGUARD, 0.04)} />
          <rect x={0} y={CY} width={CX} height={VIEW_H - CY}
            fill={hexToRgba(PATH_COLORS_RADIAL.GHOST, 0.04)} />
          <rect x={CX} y={CY} width={CX} height={VIEW_H - CY}
            fill={hexToRgba(PATH_COLORS_RADIAL.ORACLE, 0.04)} />

          {/* Phase rings */}
          <circle cx={CX} cy={CY} r={RING_PHASE_1} fill="none"
            stroke="rgba(15,23,42,0.10)" strokeWidth={1.5} strokeDasharray="8 8" />
          <circle cx={CX} cy={CY} r={RING_PHASE_2} fill="none"
            stroke="rgba(15,23,42,0.06)" strokeWidth={1.5} strokeDasharray="8 8" />
          <text x={CX + 8} y={CY - RING_PHASE_1 - 8} fontSize="11" fontWeight="700"
            fill="#94A3B8" letterSpacing="1.5">FASE 1</text>
          <text x={CX + 8} y={CY - RING_PHASE_2 - 8} fontSize="11" fontWeight="700"
            fill="#CBD5E1" letterSpacing="1.5">FASE 2 · LVL 15+</text>

          {/* Quadrant labels */}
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

          {/* Connections */}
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

          {/* Nodes */}
          {RADIAL_NODES.map((n) => (
            <NodeVisual
              key={n.id}
              node={n}
              completed={completed}
              available={availability[n.id]}
              onHover={(node, _cx, _cy) => {
                if (!node) setHovered(null);
                else setHovered({ node, x: 0, y: 0 });
              }}
              onClick={handleNodeClick}
            />
          ))}
        </svg>

        {/* Tooltip */}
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

      {/* Dev reset (small) */}
      <button onClick={reset}
        className="absolute top-3 right-3 z-30 px-3 py-1.5 rounded-md text-xs font-semibold"
        style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", color: "#475569" }}>
        Reiniciar progreso
      </button>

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
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#10B981" }}>
              {completedCount}<span style={{ color: "#94A3B8", fontWeight: 500 }}>/{totalNodes}</span>
            </div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Nodos</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#7C3AED" }}>{unlockedSecrets}</div>
            <div style={{ fontSize: 10, color: "#94A3B8" }}>Secretos</div>
          </div>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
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
