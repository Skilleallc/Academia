import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  ALL_NODES, NODE_MAP, ALL_PATHS, PATH_MAP, PHASES, PHASE_COLORS, PATH_COLORS,
  DIMENSION_META, DIMENSION_MAP, SYNERGY_BONUSES, SAGE_PASSIVE_NODE,
  TreeNode, NodeStatus, PhaseKey, PathId, ClassChoice,
} from "@/data/careerTreeData";
import { onNodeCompleted, onBossCompleted, onBossFailed, onSideQuestCompleted, onSessionStarted } from "@/services/dimensionScoreService";
import Navbar from "@/components/Navbar";
import { Lock, X, ChevronRight, ZoomIn, ZoomOut, Crosshair, Flame, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Types ───
interface NodeProgress {
  nodeId: string;
  status: NodeStatus;
}

// ─── Canvas Constants ───
const CANVAS_W = 1200;
const CANVAS_H = 1400;
const CENTER_X = CANVAS_W / 2;
const CENTER_Y = 400;

// ─── Helpers ───
function getNodeScreenPos(node: TreeNode) {
  return { x: CENTER_X + node.x, y: CENTER_Y + node.y };
}

function hexToRgba(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─── Main Component ───
const StudyCatalog: React.FC = () => {
  const { isAuthenticated, isLoading: authLoading, user } = useAuth();
  const canvasRef = useRef<HTMLDivElement>(null);

  // State
  const [zoom, setZoom] = useState(0.7);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Progress state
  const [nodeStatuses, setNodeStatuses] = useState<Record<string, NodeStatus>>({});
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [unlockedPhases, setUnlockedPhases] = useState<Set<number>>(new Set([0]));
  const [chosenClass, setChosenClass] = useState<ClassChoice | null>(null);

  // Load progress from Supabase
  useEffect(() => {
    if (!user) return;
    loadProgress();
    onSessionStarted(user.id);
  }, [user]);

  const loadProgress = async () => {
    if (!user) return;

    // Load profile
    const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
    if (prof) {
      setProfile(prof as Record<string, unknown>);
      setChosenClass(prof.chosen_class as ClassChoice | null);
    }

    // Load node progress
    const { data: nodes } = await supabase.from("user_node_progress").select("node_id, status").eq("user_id", user.id);
    const statuses: Record<string, NodeStatus> = {};

    // Set hub-0 as available by default
    statuses["hub-0"] = "available";

    if (nodes) {
      for (const n of nodes) {
        statuses[n.node_id] = n.status as NodeStatus;
      }
    }

    // Load boss progress
    const { data: bosses } = await supabase.from("user_boss_progress").select("boss_id, completed").eq("user_id", user.id);
    if (bosses) {
      for (const b of bosses) {
        if (b.completed) statuses[b.boss_id] = "completed";
      }
    }

    // Load phase progress
    const { data: phases } = await supabase.from("user_phase_progress").select("phase").eq("user_id", user.id);
    const uPhases = new Set([0]);
    if (phases) {
      for (const p of phases) uPhases.add(p.phase);
    }
    setUnlockedPhases(uPhases);

    // Calculate available nodes
    for (const node of ALL_NODES) {
      if (statuses[node.id]) continue; // Already has status

      // Check if phase is unlocked
      if (!uPhases.has(node.phase)) {
        statuses[node.id] = "locked";
        continue;
      }

      // Check if all requires are completed
      const allReqsMet = node.requires.every((r) => statuses[r] === "completed" || statuses[r] === "available");
      const allReqsCompleted = node.requires.length === 0 || node.requires.every((r) => statuses[r] === "completed");

      if (allReqsCompleted) {
        statuses[node.id] = "available";
      } else {
        statuses[node.id] = "locked";
      }
    }

    setNodeStatuses(statuses);
  };

  // Node click handler
  const handleNodeClick = (node: TreeNode) => {
    const status = nodeStatuses[node.id] || "locked";
    if (status === "locked" && node.type !== "phase_hub") return;
    setSelectedNode(node);
  };

  // Complete node action
  const handleCompleteNode = async (node: TreeNode) => {
    if (!user) return;

    if (node.type === "boss") {
      await onBossCompleted(user.id, node.id, true);
    } else {
      await onNodeCompleted(user.id, node.id, node.pathId, node.phase);
    }

    // If this is node 0-3 (archetype assignment), set archetype
    if (node.id === "0-3") {
      await supabase.from("profiles").update({ archetype: "navigator" }).eq("id", user.id);
    }

    setSelectedNode(null);
    await loadProgress();
  };

  // Pan/zoom handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".node-element")) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.max(0.3, Math.min(2.5, z - e.deltaY * 0.001)));
  }, []);

  useEffect(() => {
    const el = canvasRef.current;
    if (el) el.addEventListener("wheel", handleWheel, { passive: false });
    return () => { if (el) el.removeEventListener("wheel", handleWheel); };
  }, [handleWheel]);

  const centerView = () => {
    setPan({ x: 0, y: 0 });
    setZoom(0.7);
  };

  // ─── Render Node ───
  const renderNode = (node: TreeNode) => {
    const pos = getNodeScreenPos(node);
    const status = nodeStatuses[node.id] || "locked";
    const isHovered = hoveredNode === node.id;
    const pathColor = PATH_COLORS[node.pathId] || "#666";

    // Phase 2 class filtering
    if (node.phase === 2 && chosenClass) {
      const path = ALL_PATHS.find((p) => p.nodeIds.includes(node.id) || p.bossId === node.id);
      if (path?.classReq && path.classReq !== chosenClass) {
        return (
          <g key={node.id} opacity={0.15}>
            <circle cx={pos.x} cy={pos.y} r={14} fill="#0A0A14" stroke="#1E1E35" strokeWidth={1} />
          </g>
        );
      }
    }

    let shape: React.ReactNode;
    const r = node.type === "boss" ? 28 : node.type === "phase_hub" ? 34 : node.type === "keystone" ? 22 : 16;

    // Colors based on status
    let fill = "#0A0A14";
    let stroke = "#1E1E35";
    let strokeW = 1;
    let glowFilter = "";
    let opacity = status === "locked" ? 0.5 : 1;

    if (status === "available") {
      fill = hexToRgba(pathColor, 0.15);
      stroke = hexToRgba(pathColor, 0.7);
      strokeW = 1.5;
      glowFilter = `drop-shadow(0 0 8px ${hexToRgba(pathColor, 0.4)})`;
    } else if (status === "completed") {
      fill = hexToRgba(pathColor, 0.3);
      stroke = pathColor;
      strokeW = 2;
      glowFilter = `drop-shadow(0 0 14px ${hexToRgba(pathColor, 0.7)}) drop-shadow(0 0 28px ${hexToRgba(pathColor, 0.25)})`;
    }

    if (node.type === "boss") {
      if (status === "available") {
        stroke = "#FF9800";
        glowFilter = `drop-shadow(0 0 16px rgba(255,152,0,0.5)) drop-shadow(0 0 32px rgba(255,152,0,0.2))`;
      } else if (status === "completed") {
        stroke = "#FF9800";
        glowFilter = `drop-shadow(0 0 20px rgba(255,152,0,0.8)) drop-shadow(0 0 40px rgba(255,152,0,0.3))`;
      }
      // Octagon
      const points = Array.from({ length: 8 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 8 - Math.PI / 8;
        return `${pos.x + r * Math.cos(angle)},${pos.y + r * Math.sin(angle)}`;
      }).join(" ");
      shape = (
        <polygon
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeW}
          strokeDasharray={status === "locked" ? "4 3" : "none"}
          style={{ filter: glowFilter }}
        />
      );
    } else if (node.type === "phase_hub") {
      // Diamond
      const s = r;
      const points = `${pos.x},${pos.y - s} ${pos.x + s},${pos.y} ${pos.x},${pos.y + s} ${pos.x - s},${pos.y}`;
      shape = (
        <polygon
          points={points}
          fill={status === "locked" ? "none" : fill}
          stroke={stroke}
          strokeWidth={status === "locked" ? 1 : 2.5}
          strokeDasharray={status === "locked" ? "3 5" : "none"}
          style={{ filter: glowFilter }}
        />
      );
    } else if (node.type === "keystone") {
      // Hexagon
      const points = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 6 - Math.PI / 6;
        return `${pos.x + r * Math.cos(angle)},${pos.y + r * Math.sin(angle)}`;
      }).join(" ");
      shape = (
        <polygon
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeW}
          style={{ filter: glowFilter }}
        />
      );
    } else {
      shape = (
        <circle
          cx={pos.x}
          cy={pos.y}
          r={r}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeW}
          style={{ filter: glowFilter }}
        />
      );
    }

    // Icon text
    let iconChar = "";
    if (status === "locked") iconChar = "🔒";
    else if (status === "completed") iconChar = "✓";
    else if (node.type === "boss") iconChar = "💀";

    return (
      <g
        key={node.id}
        className="node-element"
        style={{ cursor: status === "locked" ? "not-allowed" : "pointer", opacity }}
        onClick={() => handleNodeClick(node)}
        onMouseEnter={() => setHoveredNode(node.id)}
        onMouseLeave={() => setHoveredNode(null)}
      >
        {/* Pulse animation for available nodes */}
        {status === "available" && (
          <circle
            cx={pos.x}
            cy={pos.y}
            r={r + 6}
            fill="none"
            stroke={node.type === "boss" ? "#FF9800" : pathColor}
            strokeWidth={1}
            opacity={0.5}
          >
            <animate attributeName="r" from={r + 2} to={r + 12} dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.6" to="0" dur="2.5s" repeatCount="indefinite" />
          </circle>
        )}

        {shape}

        {/* Icon/text */}
        <text
          x={pos.x}
          y={pos.y + 4}
          textAnchor="middle"
          fontSize={status === "completed" ? 12 : 10}
          fill={status === "completed" ? "#fff" : "#666"}
          style={{ pointerEvents: "none" }}
        >
          {iconChar}
        </text>

        {/* Label for keystones and bosses */}
        {(node.type === "keystone" || node.type === "boss" || node.type === "phase_hub") && (
          <text
            x={pos.x}
            y={pos.y + r + 14}
            textAnchor="middle"
            fontSize={node.type === "phase_hub" ? 11 : 9}
            fill={node.type === "boss" ? "#FF9800" : pathColor}
            fontWeight={700}
            style={{ pointerEvents: "none" }}
          >
            {node.type === "boss" ? "BOSS" : node.title}
          </text>
        )}

        {/* Hover tooltip */}
        {isHovered && (
          <foreignObject x={pos.x + r + 8} y={pos.y - 40} width={220} height={120} style={{ pointerEvents: "none" }}>
            <div
              style={{
                background: "#0D0D1A",
                border: `1px solid ${hexToRgba(pathColor, 0.4)}`,
                borderRadius: 8,
                padding: "10px 12px",
                backdropFilter: "blur(12px)",
                color: "#E8E8F0",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{node.title}</div>
              <div style={{ fontSize: 9, color: pathColor, marginBottom: 4 }}>{node.pathId.toUpperCase()}</div>
              <div style={{ fontSize: 11, color: "#6666AA", lineHeight: 1.3 }}>
                {node.description.slice(0, 80)}
              </div>
              <div style={{ fontSize: 11, color: "#69F0AE", marginTop: 4 }}>+{node.xp} XP</div>
            </div>
          </foreignObject>
        )}
      </g>
    );
  };

  // ─── Render Connections ───
  const renderConnections = () => {
    const lines: React.ReactNode[] = [];

    for (const node of ALL_NODES) {
      for (const targetId of node.unlocks) {
        const target = NODE_MAP[targetId];
        if (!target) continue;

        const from = getNodeScreenPos(node);
        const to = getNodeScreenPos(target);
        const fromStatus = nodeStatuses[node.id] || "locked";
        const toStatus = nodeStatuses[targetId] || "locked";
        const pathColor = PATH_COLORS[node.pathId] || "#666";

        let strokeColor = "#1A1A2E";
        let strokeWidth = 1;
        let dashArray = "4 6";
        let opacity = 0.3;

        if (fromStatus === "completed" && toStatus === "available") {
          strokeColor = hexToRgba(pathColor, 0.6);
          strokeWidth = 1.5;
          dashArray = "none";
          opacity = 1;
        } else if (fromStatus === "completed" && toStatus === "completed") {
          strokeColor = hexToRgba(pathColor, 0.9);
          strokeWidth = 2;
          dashArray = "none";
          opacity = 1;
        }

        if (target.type === "boss") {
          strokeColor = fromStatus === "completed" ? hexToRgba("#FF9800", 0.5) : strokeColor;
          strokeWidth = Math.max(strokeWidth, 2);
        }

        // Bezier curve
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const cx1 = from.x + dx * 0.3;
        const cy1 = from.y + dy * 0.1;
        const cx2 = from.x + dx * 0.7;
        const cy2 = to.y - dy * 0.1;

        lines.push(
          <path
            key={`${node.id}-${targetId}`}
            d={`M ${from.x} ${from.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${to.x} ${to.y}`}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={dashArray}
            opacity={opacity}
          />
        );
      }
    }
    return lines;
  };

  // ─── Side Panel ───
  const renderSidePanel = () => {
    const totalXp = (profile?.total_xp as number) ?? 0;
    const streak = (profile?.streak_current as number) ?? 0;
    const currentPhase = (profile?.current_phase as number) ?? 0;

    return (
      <div className="w-80 flex-shrink-0 flex flex-col" style={{ background: "#0A0A14", borderLeft: "1px solid #1A1A2E" }}>
        {/* Global state */}
        <div className="p-4 border-b" style={{ borderColor: "#1A1A2E" }}>
          <div className="flex items-center justify-between mb-3">
            <span style={{ color: "#6666AA", fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>XP Total</span>
            <span style={{ color: "#C8A96E", fontSize: 24, fontFamily: "monospace", fontWeight: 700 }}>{totalXp}</span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="flex items-center gap-1" style={{ color: "#6666AA", fontSize: 11 }}>
              <Flame className="h-3 w-3" style={{ color: "#FF9800" }} /> Streak
            </span>
            <span style={{ color: "#FF9800", fontSize: 16, fontWeight: 600 }}>{streak} días</span>
          </div>
          <div className="flex items-center justify-between">
            <span style={{ color: "#6666AA", fontSize: 11 }}>Fase actual</span>
            <span
              className="px-2 py-0.5 rounded text-xs font-bold"
              style={{ background: hexToRgba(PHASE_COLORS[currentPhase as PhaseKey] || "#666", 0.2), color: PHASE_COLORS[currentPhase as PhaseKey] || "#666" }}
            >
              FASE {currentPhase}
            </span>
          </div>
        </div>

        {/* Selected node detail */}
        {selectedNode ? (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <div
                className="h-1 w-full rounded"
                style={{ background: PATH_COLORS[selectedNode.pathId] || "#666" }}
              />
              <button onClick={() => setSelectedNode(null)} className="ml-2">
                <X className="h-4 w-4" style={{ color: "#6666AA" }} />
              </button>
            </div>

            <h3 style={{ color: "#E8E8F0", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
              {selectedNode.title}
            </h3>
            <div className="flex gap-2 mb-3">
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: hexToRgba(PATH_COLORS[selectedNode.pathId], 0.2), color: PATH_COLORS[selectedNode.pathId] }}>
                {selectedNode.pathId.toUpperCase()}
              </span>
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)", color: "#6666AA" }}>
                FASE {selectedNode.phase}
              </span>
            </div>

            <p style={{ color: "#6666AA", fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>
              {selectedNode.description}
            </p>

            {selectedNode.activityType && (
              <div className="mb-3">
                <span style={{ color: "#6666AA", fontSize: 11 }}>Tipo: </span>
                <span style={{ color: "#E8E8F0", fontSize: 12 }}>{selectedNode.activityType}</span>
              </div>
            )}

            <div className="mb-4" style={{ color: "#69F0AE", fontSize: 14, fontWeight: 600 }}>
              +{selectedNode.xp} XP
            </div>

            {selectedNode.dimensionDeltas.length > 0 && (
              <div className="mb-4 space-y-1">
                <span style={{ color: "#6666AA", fontSize: 11 }}>Dimensiones que alimenta:</span>
                {selectedNode.dimensionDeltas.map((d, i) => (
                  <div key={i} style={{ color: "#69F0AE", fontSize: 12 }}>
                    ↑ {DIMENSION_MAP[d.dimension]?.label || d.dimension} +{d.delta}
                  </div>
                ))}
              </div>
            )}

            {nodeStatuses[selectedNode.id] === "available" && (
              <Button
                className="w-full"
                style={{
                  background: selectedNode.type === "boss" ? "#FF9800" : PATH_COLORS[selectedNode.pathId],
                  color: "#fff",
                }}
                onClick={() => handleCompleteNode(selectedNode)}
              >
                {selectedNode.type === "boss" ? "Enfrentar Boss" : "Comenzar"}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}

            {nodeStatuses[selectedNode.id] === "completed" && (
              <div className="text-center py-3 rounded" style={{ background: "rgba(105,240,174,0.1)", color: "#69F0AE" }}>
                ✓ Completado
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center" style={{ color: "#6666AA" }}>
              <Star className="h-8 w-8 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Selecciona un nodo para ver su detalle</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ─── Auth check ───
  if (authLoading) return <div className="min-h-screen flex items-center justify-center" style={{ background: "#050508", color: "#E8E8F0" }}>Cargando...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="h-screen flex flex-col" style={{ background: "#050508" }}>
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        {/* Canvas area */}
        <div
          className="flex-1 relative overflow-hidden"
          style={{ cursor: isDragging ? "grabbing" : "crosshair" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          ref={canvasRef}
        >
          {/* Background vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)",
            }}
          />

          {/* Ambient glows */}
          {PHASES.map((phase) => {
            const hub = NODE_MAP[phase.hubId];
            if (!hub) return null;
            const pos = getNodeScreenPos(hub);
            return (
              <div
                key={phase.phase}
                className="absolute pointer-events-none"
                style={{
                  left: pos.x * zoom + pan.x - 200,
                  top: pos.y * zoom + pan.y - 200,
                  width: 400,
                  height: 400,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${hexToRgba(phase.color, 0.06)} 0%, transparent 70%)`,
                  filter: "blur(60px)",
                  transform: `scale(${zoom})`,
                }}
              />
            );
          })}

          {/* SVG Canvas */}
          <svg
            width={CANVAS_W}
            height={CANVAS_H}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: "0 0",
              transition: isDragging ? "none" : "transform 0.15s ease",
            }}
          >
            {/* Connections */}
            {renderConnections()}

            {/* Nodes */}
            {ALL_NODES.map(renderNode)}
          </svg>

          {/* Zoom controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.15))}
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setZoom((z) => Math.max(0.3, z - 0.15))}
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={centerView}
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}
            >
              <Crosshair className="h-4 w-4" />
            </Button>
          </div>

          {/* Minimap */}
          <div
            className="absolute bottom-4 left-4 rounded-lg overflow-hidden"
            style={{
              width: 160,
              height: 120,
              background: "rgba(5,5,10,0.9)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <svg width={160} height={120} viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}>
              {ALL_NODES.map((node) => {
                const pos = getNodeScreenPos(node);
                const status = nodeStatuses[node.id] || "locked";
                const color = status === "completed" ? PATH_COLORS[node.pathId] : status === "available" ? "#444" : "#222";
                return (
                  <circle
                    key={node.id}
                    cx={pos.x}
                    cy={pos.y}
                    r={node.type === "boss" ? 8 : 4}
                    fill={color}
                  />
                );
              })}
              {/* Viewport rectangle */}
              <rect
                x={-pan.x / zoom}
                y={-pan.y / zoom}
                width={(canvasRef.current?.clientWidth ?? 800) / zoom}
                height={(canvasRef.current?.clientHeight ?? 600) / zoom}
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth={4}
              />
            </svg>
          </div>
        </div>

        {/* Side panel */}
        {renderSidePanel()}
      </div>
    </div>
  );
};

export default StudyCatalog;
