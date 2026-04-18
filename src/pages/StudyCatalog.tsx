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
import LeftPanel from "@/components/tree/LeftPanel";
import BossModal from "@/components/tree/BossModal";
import PathEmblem from "@/components/tree/PathEmblem";
import { Lock, X, ChevronRight, ZoomIn, ZoomOut, Crosshair, Flame, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Canvas Constants ───
const CANVAS_W = 1200;
const CANVAS_H = 1400;
const CENTER_X = CANVAS_W / 2;
const CENTER_Y = 400;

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
  const [selectedPath, setSelectedPath] = useState<PathId | null>(null);
  const [bossModalNode, setBossModalNode] = useState<TreeNode | null>(null);

  // Progress state
  const [nodeStatuses, setNodeStatuses] = useState<Record<string, NodeStatus>>({});
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [unlockedPhases, setUnlockedPhases] = useState<Set<number>>(new Set([0]));
  const [chosenClass, setChosenClass] = useState<ClassChoice | null>(null);

  // Mobile drawer
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Load progress from Supabase
  useEffect(() => {
    if (!user) return;
    loadProgress();
    onSessionStarted(user.id);
  }, [user]);

  const loadProgress = async () => {
    if (!user) return;
    const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
    if (prof) {
      setProfile(prof as Record<string, unknown>);
      setChosenClass(prof.chosen_class as ClassChoice | null);
    }

    const { data: nodes } = await supabase.from("user_node_progress").select("node_id, status").eq("user_id", user.id);
    const statuses: Record<string, NodeStatus> = {};
    statuses["hub-0"] = "available";

    if (nodes) {
      for (const n of nodes) statuses[n.node_id] = n.status as NodeStatus;
    }

    const { data: bosses } = await supabase.from("user_boss_progress").select("boss_id, completed").eq("user_id", user.id);
    if (bosses) {
      for (const b of bosses) {
        if (b.completed) statuses[b.boss_id] = "completed";
      }
    }

    const { data: phases } = await supabase.from("user_phase_progress").select("phase").eq("user_id", user.id);
    const uPhases = new Set([0]);
    if (phases) {
      for (const p of phases) uPhases.add(p.phase);
    }
    setUnlockedPhases(uPhases);

    for (const node of ALL_NODES) {
      if (statuses[node.id]) continue;
      if (!uPhases.has(node.phase)) { statuses[node.id] = "locked"; continue; }
      const allReqsCompleted = node.requires.length === 0 || node.requires.every((r) => statuses[r] === "completed");
      statuses[node.id] = allReqsCompleted ? "available" : "locked";
    }
    setNodeStatuses(statuses);
  };

  // Node click — selección informativa permitida en cualquier estado.
  // El acceso real (completar/enfrentar) se valida en handleCompleteNode.
  const handleNodeClick = (node: TreeNode) => {
    if (node.type === "boss") {
      setBossModalNode(node);
      return;
    }
    setSelectedNode(node);
    setMobileDrawerOpen(true);
  };

  // Complete node — solo si está disponible
  const handleCompleteNode = async (node: TreeNode) => {
    if (!user) return;
    const status = nodeStatuses[node.id] || "locked";
    if (status !== "available") return; // guardia: bloqueado o ya completado
    if (node.type === "boss") {
      await onBossCompleted(user.id, node.id, true);
    } else {
      await onNodeCompleted(user.id, node.id, node.pathId, node.phase);
    }
    if (node.id === "0-3") {
      await supabase.from("profiles").update({ archetype: "navigator" }).eq("id", user.id);
    }
    setSelectedNode(null);
    setBossModalNode(null);
    setMobileDrawerOpen(false);
    await loadProgress();
  };

  // Helper: requisitos faltantes para desbloquear un nodo
  const getMissingRequirements = (node: TreeNode): { phaseLocked: boolean; missingNodes: TreeNode[] } => {
    const phaseLocked = !unlockedPhases.has(node.phase);
    const missingNodes = node.requires
      .filter((r) => nodeStatuses[r] !== "completed")
      .map((r) => NODE_MAP[r])
      .filter(Boolean);
    return { phaseLocked, missingNodes };
  };

  // Path selection with auto-pan
  const handleSelectPath = (pathId: PathId | null) => {
    setSelectedPath(pathId);
    if (pathId && canvasRef.current) {
      const pathObj = ALL_PATHS.find((p) => p.id === pathId);
      if (pathObj) {
        const pathNodes = pathObj.nodeIds.map((id) => NODE_MAP[id]).filter(Boolean);
        if (pathNodes.length > 0) {
          const avgX = pathNodes.reduce((s, n) => s + (CENTER_X + n.x), 0) / pathNodes.length;
          const avgY = pathNodes.reduce((s, n) => s + (CENTER_Y + n.y), 0) / pathNodes.length;
          const containerW = canvasRef.current.clientWidth;
          const containerH = canvasRef.current.clientHeight;
          const targetPanX = containerW / 2 - avgX * zoom;
          const targetPanY = containerH / 2 - avgY * zoom;
          setPan({ x: targetPanX, y: targetPanY });
        }
      }
    }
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

  const centerView = () => { setPan({ x: 0, y: 0 }); setZoom(0.7); };

  // Canvas click deselect
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (!(e.target as HTMLElement).closest(".node-element")) {
      if (selectedPath) setSelectedPath(null);
    }
  };

  // ─── Is node in selected path? ───
  const isInSelectedPath = (node: TreeNode): boolean => {
    if (!selectedPath) return true; // no filter
    if (node.pathId === selectedPath) return true;
    // Include phase hubs
    if (node.type === "phase_hub") return true;
    // Boss of selected path
    const path = ALL_PATHS.find((p) => p.id === selectedPath);
    if (path && path.bossId === node.id) return true;
    return false;
  };

  // ─── Render Node ───
  const renderNode = (node: TreeNode) => {
    const pos = getNodeScreenPos(node);
    const status = nodeStatuses[node.id] || "locked";
    const isHovered = hoveredNode === node.id;
    const pathColor = PATH_COLORS[node.pathId] || "#666";
    const inPath = isInSelectedPath(node);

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

    // Illumination: dim nodes not in selected path
    let dimFactor = 1;
    if (selectedPath && !inPath) {
      dimFactor = node.type === "boss" ? 0.4 : 0.25;
    }
    // Brighten selected path nodes
    let glowBoost = 1;
    if (selectedPath && inPath) {
      glowBoost = 1.8;
    }

    const isBoss = node.type === "boss";
    const r = isBoss ? 32 : node.type === "phase_hub" ? 34 : node.type === "keystone" ? 22 : 16;

    let fill = "#0A0A14";
    let stroke = "#1E1E35";
    let strokeW = 1;
    let glowFilter = "";
    let opacity = status === "locked" ? 0.5 : 1;

    if (status === "available") {
      fill = hexToRgba(pathColor, 0.15);
      stroke = hexToRgba(pathColor, 0.7);
      strokeW = 1.5;
      const glowSize = selectedPath && inPath ? 18 : 8;
      glowFilter = `drop-shadow(0 0 ${glowSize}px ${hexToRgba(pathColor, selectedPath && inPath ? 0.85 : 0.4)})`;
    } else if (status === "completed") {
      fill = hexToRgba(pathColor, 0.3);
      stroke = pathColor;
      strokeW = 2;
      const glowSize = selectedPath && inPath ? 24 : 14;
      glowFilter = `drop-shadow(0 0 ${glowSize}px ${hexToRgba(pathColor, selectedPath && inPath ? 1 : 0.7)}) drop-shadow(0 0 ${glowSize * 2}px ${hexToRgba(pathColor, 0.25)})`;
    }

    if (selectedPath && inPath && (nodeStatuses[node.id] || "locked") === "locked") {
      opacity = 0.65;
      stroke = hexToRgba(pathColor, 0.3);
    }

    opacity *= dimFactor;

    let shape: React.ReactNode;

    if (isBoss) {
      // ─── BOSS NODE — Spiked Octagon ───
      const bossColor = status === "completed" ? "#FFD700" : "#FF9800";
      if (status === "available") {
        stroke = bossColor;
        fill = "url(#bossGradAvail)";
        glowFilter = `drop-shadow(0 0 ${12 * glowBoost}px rgba(255,152,0,0.6)) drop-shadow(0 0 ${28 * glowBoost}px rgba(255,152,0,0.3)) drop-shadow(0 0 52px rgba(255,152,0,0.12))`;
      } else if (status === "completed") {
        stroke = bossColor;
        fill = "url(#bossGradDone)";
        glowFilter = `drop-shadow(0 0 ${16 * glowBoost}px rgba(255,215,0,0.8)) drop-shadow(0 0 ${36 * glowBoost}px rgba(255,215,0,0.4)) drop-shadow(0 0 64px rgba(255,215,0,0.15))`;
      }

      // Spiked octagon: alternating outer/inner points
      const outerR = 26;
      const innerR = 20;
      const points = Array.from({ length: 16 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 16 - Math.PI / 16;
        const rad = i % 2 === 0 ? outerR : innerR;
        return `${pos.x + rad * Math.cos(angle)},${pos.y + rad * Math.sin(angle)}`;
      }).join(" ");

      shape = (
        <>
          {/* Outer ring for available/completed */}
          {status !== "locked" && (
            <circle
              cx={pos.x} cy={pos.y} r={34}
              fill="none"
              stroke={hexToRgba(bossColor, status === "completed" ? 0.9 : 0.6)}
              strokeWidth={1}
              strokeDasharray="none"
              style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`0 ${pos.x} ${pos.y}`}
                to={`360 ${pos.x} ${pos.y}`}
                dur={status === "completed" ? "25s" : "30s"}
                repeatCount="indefinite"
              />
            </circle>
          )}
          {status === "completed" && (
            <circle
              cx={pos.x} cy={pos.y} r={42}
              fill="none"
              stroke={hexToRgba("#FFD700", 0.3)}
              strokeWidth={0.5}
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`360 ${pos.x} ${pos.y}`}
                to={`0 ${pos.x} ${pos.y}`}
                dur="25s"
                repeatCount="indefinite"
              />
            </circle>
          )}
          <polygon
            points={points}
            fill={fill}
            stroke={stroke}
            strokeWidth={2}
            strokeDasharray={status === "locked" ? "4 3" : "none"}
            style={{ filter: glowFilter }}
          />
          {/* Grid pattern overlay */}
          <rect
            x={pos.x - outerR} y={pos.y - outerR}
            width={outerR * 2} height={outerR * 2}
            fill="url(#bossGrid)"
            opacity={0.08}
            clipPath={`polygon(${points.split(" ").map(p => {
              const [px, py] = p.split(",");
              return `${parseFloat(px) - pos.x + outerR}px ${parseFloat(py) - pos.y + outerR}px`;
            }).join(", ")})`}
            style={{ pointerEvents: "none" }}
          />
          {/* Orbiting particles for available/completed */}
          {status === "available" && Array.from({ length: 5 }).map((_, i) => (
            <circle key={`bp-${i}`} r={2} fill={hexToRgba("#FF9800", 0.7)}>
              <animateMotion
                dur={`${8 + i * 1.5}s`}
                repeatCount="indefinite"
                path={`M ${pos.x + 45} ${pos.y} A 45 45 0 1 1 ${pos.x + 44.9} ${pos.y}`}
                begin={`${i * 1.5}s`}
              />
              <animate attributeName="opacity" values="0.7;0.1;0.7" dur={`${8 + i * 1.5}s`} repeatCount="indefinite" />
            </circle>
          ))}
          {status === "completed" && Array.from({ length: 8 }).map((_, i) => (
            <circle key={`bpc-${i}`} r={1.5} fill={hexToRgba("#FFD700", 0.6)}>
              <animateMotion
                dur={`${10 + i * 2}s`}
                repeatCount="indefinite"
                path={`M ${pos.x + 50 + i * 3} ${pos.y} A ${50 + i * 3} ${50 + i * 3} 0 1 1 ${pos.x + 49.9 + i * 3} ${pos.y}`}
                begin={`${i}s`}
              />
              <animate attributeName="opacity" values="0.5;0.05;0.5" dur={`${10 + i * 2}s`} repeatCount="indefinite" />
            </circle>
          ))}
          {/* Pulse for available */}
          {status === "available" && (
            <circle cx={pos.x} cy={pos.y} r={outerR} fill="none" stroke="#FF9800" strokeWidth={1.5}>
              <animate attributeName="r" from={`${outerR}`} to={`${outerR + 14}`} dur="1.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.5" to="0" dur="1.8s" repeatCount="indefinite" />
            </circle>
          )}
        </>
      );
    } else if (node.type === "phase_hub") {
      const s = r;
      const points = `${pos.x},${pos.y - s} ${pos.x + s},${pos.y} ${pos.x},${pos.y + s} ${pos.x - s},${pos.y}`;
      shape = (
        <polygon
          points={points}
          fill={status === "locked" ? "none" : fill}
          stroke={stroke}
          strokeWidth={status === "locked" ? 1 : 2.5}
          strokeDasharray={status === "locked" ? "3 5" : "none"}
          style={{
            filter: glowFilter,
            transformOrigin: `${pos.x}px ${pos.y}px`,
            animation: status !== "locked" ? `spin ${selectedPath ? "15s" : "20s"} linear infinite` : "none",
          }}
        />
      );
    } else if (node.type === "keystone") {
      const points = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 6 - Math.PI / 6;
        return `${pos.x + r * Math.cos(angle)},${pos.y + r * Math.sin(angle)}`;
      }).join(" ");
      shape = (
        <polygon points={points} fill={fill} stroke={stroke} strokeWidth={strokeW} style={{ filter: glowFilter }} />
      );
    } else {
      shape = (
        <circle cx={pos.x} cy={pos.y} r={r} fill={fill} stroke={stroke} strokeWidth={strokeW} style={{ filter: glowFilter }} />
      );
    }

    let iconChar = "";
    if (status === "locked") iconChar = "🔒";
    else if (status === "completed") iconChar = isBoss ? "👑" : "✓";
    else if (isBoss) iconChar = "⚔";

    return (
      <g
        key={node.id}
        className="node-element"
        style={{
          cursor: "pointer",
          opacity,
          transition: "opacity 0.3s ease",
        }}
        onClick={() => handleNodeClick(node)}
        onMouseEnter={() => setHoveredNode(node.id)}
        onMouseLeave={() => setHoveredNode(null)}
      >
        {/* Pulse for available non-boss */}
        {status === "available" && !isBoss && (
          <circle cx={pos.x} cy={pos.y} r={r + 6} fill="none" stroke={pathColor} strokeWidth={1} opacity={0.5}>
            <animate attributeName="r" from={`${r + 2}`} to={`${r + 12}`} dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" from="0.6" to="0" dur="2.5s" repeatCount="indefinite" />
          </circle>
        )}

        {shape}

        {/* Icon */}
        <text
          x={pos.x} y={pos.y + (isBoss ? 5 : 4)}
          textAnchor="middle"
          fontSize={isBoss ? 14 : status === "completed" ? 12 : 10}
          fill={status === "completed" ? "#fff" : "#666"}
          style={{ pointerEvents: "none" }}
        >
          {iconChar}
        </text>

        {/* Boss labels */}
        {isBoss && (
          <>
            <g>
              <rect
                x={pos.x - 22} y={pos.y - 42}
                width={44} height={16}
                rx={3}
                fill="rgba(0,0,0,0.6)"
              />
              <text
                x={pos.x} y={pos.y - 30}
                textAnchor="middle"
                fontSize={8}
                fill={status === "completed" ? "#FFD700" : status === "available" ? "#FF9800" : "#444"}
                fontWeight={700}
                letterSpacing={3}
                style={{ pointerEvents: "none", fontFamily: "Syne, sans-serif" }}
              >
                ⚔ BOSS
              </text>
            </g>
            <text
              x={pos.x} y={pos.y + 42}
              textAnchor="middle"
              fontSize={9}
              fill="rgba(232,232,240,0.8)"
              fontWeight={600}
              style={{ pointerEvents: "none", fontFamily: "Syne, sans-serif" }}
            >
              {node.title.length > 20 ? node.title.slice(0, 18) + "..." : `"${node.title}"`}
            </text>
          </>
        )}

        {/* Labels for keystones and hubs */}
        {(node.type === "keystone" || node.type === "phase_hub") && (
          <text
            x={pos.x} y={pos.y + r + 14}
            textAnchor="middle"
            fontSize={node.type === "phase_hub" ? 11 : 9}
            fill={pathColor}
            fontWeight={700}
            style={{ pointerEvents: "none" }}
          >
            {node.title}
          </text>
        )}

        {/* Hover tooltip (non-boss) */}
        {isHovered && !isBoss && (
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
              <div style={{ fontSize: 11, color: "#6666AA", lineHeight: 1.3 }}>{node.description.slice(0, 80)}</div>
              <div style={{ fontSize: 11, color: "#69F0AE", marginTop: 4 }}>+{node.xp} XP</div>
            </div>
          </foreignObject>
        )}

        {/* Boss hover tooltip */}
        {isHovered && isBoss && (
          <foreignObject x={pos.x + 36} y={pos.y - 60} width={260} height={180} style={{ pointerEvents: "none" }}>
            <div
              style={{
                background: "#120800",
                border: "1px solid #FF9800",
                borderRadius: 8,
                padding: "12px 14px",
                backdropFilter: "blur(12px)",
                color: "#E8E8F0",
              }}
            >
              <div style={{ fontSize: 9, color: "#FF9800", letterSpacing: 2, fontWeight: 700, marginBottom: 4 }}>
                ⚔ BOSS ENCOUNTER
              </div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, fontFamily: "Syne, sans-serif" }}>
                {node.title}
              </div>
              <div style={{ fontSize: 12, color: "#9999BB", lineHeight: 1.4, marginBottom: 6 }}>
                {node.description.slice(0, 100)}
              </div>
              <div style={{ fontSize: 12, color: "#69F0AE", fontWeight: 600 }}>+{node.xp} XP</div>
              {status === "available" && (
                <div style={{ fontSize: 10, color: "#FF9800", marginTop: 4 }}>Haz click para enfrentar</div>
              )}
              {status === "completed" && (
                <div style={{ fontSize: 10, color: "#69F0AE", marginTop: 4 }}>DERROTADO ✓</div>
              )}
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
        let lineOpacity = 0.3;

        if (fromStatus === "completed" && toStatus === "available") {
          strokeColor = hexToRgba(pathColor, 0.6);
          strokeWidth = 1.5;
          dashArray = "none";
          lineOpacity = 1;
        } else if (fromStatus === "completed" && toStatus === "completed") {
          strokeColor = hexToRgba(pathColor, 0.9);
          strokeWidth = 2;
          dashArray = "none";
          lineOpacity = 1;
        }

        if (target.type === "boss") {
          strokeColor = fromStatus === "completed" ? hexToRgba("#FF9800", 0.5) : strokeColor;
          strokeWidth = Math.max(strokeWidth, 2);
        }

        // Dim if not in selected path
        const nodeInPath = isInSelectedPath(node);
        const targetInPath = isInSelectedPath(target);
        if (selectedPath && !nodeInPath && !targetInPath) {
          lineOpacity *= 0.15;
          strokeWidth = 1;
        } else if (selectedPath && (nodeInPath || targetInPath)) {
          strokeWidth += 0.5;
        }

        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const cx1 = from.x + dx * 0.3;
        const cy1 = from.y + dy * 0.1;
        const cx2 = from.x + dx * 0.7;
        const cy2 = to.y - dy * 0.1;

        const pathD = `M ${from.x} ${from.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${to.x} ${to.y}`;

        lines.push(
          <path
            key={`${node.id}-${targetId}`}
            d={pathD}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={dashArray}
            opacity={lineOpacity}
            style={{ transition: "opacity 0.3s ease, stroke-width 0.3s ease" }}
          />
        );

        // Particle on completed→completed connections in selected path
        if (fromStatus === "completed" && toStatus === "completed" && (!selectedPath || (nodeInPath && targetInPath))) {
          lines.push(
            <circle key={`part-${node.id}-${targetId}`} r={2} fill="rgba(255,255,255,0.8)">
              <animateMotion dur="3s" repeatCount="indefinite" path={pathD} />
            </circle>
          );
        }
      }
    }
    return lines;
  };

  // ─── Side Panel (Right) ───
  const renderSidePanel = () => {
    const totalXp = (profile?.total_xp as number) ?? 0;
    const streak = (profile?.streak_current as number) ?? 0;
    const currentPhase = (profile?.current_phase as number) ?? 0;

    return (
      <div
        className="hidden lg:flex flex-col flex-shrink-0"
        style={{ width: 320, background: "#0A0A14", borderLeft: "1px solid #1A1A2E" }}
      >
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
              style={{
                background: hexToRgba(PHASE_COLORS[currentPhase as PhaseKey] || "#666", 0.2),
                color: PHASE_COLORS[currentPhase as PhaseKey] || "#666",
              }}
            >
              FASE {currentPhase}
            </span>
          </div>
        </div>

        {/* Selected node detail */}
        {selectedNode ? (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="h-1 w-full rounded" style={{ background: PATH_COLORS[selectedNode.pathId] || "#666" }} />
              <button onClick={() => setSelectedNode(null)} className="ml-2">
                <X className="h-4 w-4" style={{ color: "#6666AA" }} />
              </button>
            </div>

            <h3 style={{ color: "#E8E8F0", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{selectedNode.title}</h3>
            <div className="flex gap-2 mb-3">
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: hexToRgba(PATH_COLORS[selectedNode.pathId], 0.2), color: PATH_COLORS[selectedNode.pathId] }}>
                {selectedNode.pathId.toUpperCase()}
              </span>
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)", color: "#6666AA" }}>
                FASE {selectedNode.phase}
              </span>
            </div>

            <p style={{ color: "#6666AA", fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>{selectedNode.description}</p>

            {selectedNode.activityType && (
              <div className="mb-3">
                <span style={{ color: "#6666AA", fontSize: 11 }}>Tipo: </span>
                <span style={{ color: "#E8E8F0", fontSize: 12 }}>{selectedNode.activityType}</span>
              </div>
            )}

            <div className="mb-4" style={{ color: "#69F0AE", fontSize: 14, fontWeight: 600 }}>+{selectedNode.xp} XP</div>

            {selectedNode.dimensionDeltas.length > 0 && (
              <div className="mb-4 space-y-1">
                <span style={{ color: "#6666AA", fontSize: 11 }}>Dimensiones que alimenta:</span>
                {selectedNode.dimensionDeltas.map((d, i) => (
                  <div key={i} style={{ color: "#69F0AE", fontSize: 12 }}>↑ {DIMENSION_MAP[d.dimension]?.label || d.dimension} +{d.delta}</div>
                ))}
              </div>
            )}

            {nodeStatuses[selectedNode.id] === "available" && (
              <Button
                className="w-full"
                style={{ background: PATH_COLORS[selectedNode.pathId], color: "#fff" }}
                onClick={() => handleCompleteNode(selectedNode)}
              >
                Comenzar <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}

            {nodeStatuses[selectedNode.id] === "completed" && (
              <div className="text-center py-3 rounded" style={{ background: "rgba(105,240,174,0.1)", color: "#69F0AE" }}>✓ Completado</div>
            )}

            {nodeStatuses[selectedNode.id] === "locked" && (() => {
              const { phaseLocked, missingNodes } = getMissingRequirements(selectedNode);
              return (
                <div
                  className="rounded p-3"
                  style={{
                    background: "rgba(102,102,170,0.08)",
                    border: "1px dashed rgba(102,102,170,0.3)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="h-3.5 w-3.5" style={{ color: "#9999BB" }} />
                    <span style={{ color: "#9999BB", fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>
                      NODO BLOQUEADO
                    </span>
                  </div>
                  {phaseLocked && (
                    <p style={{ color: "#9999BB", fontSize: 12, marginBottom: 8 }}>
                      Esta Fase aún no está desbloqueada. Completa la Fase anterior para acceder.
                    </p>
                  )}
                  {missingNodes.length > 0 && (
                    <>
                      <p style={{ color: "#6666AA", fontSize: 11, marginBottom: 6 }}>
                        Requisitos pendientes:
                      </p>
                      <ul className="space-y-1">
                        {missingNodes.map((m) => (
                          <li key={m.id} style={{ color: "#E8E8F0", fontSize: 12 }}>
                            • {m.title}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {!phaseLocked && missingNodes.length === 0 && (
                    <p style={{ color: "#9999BB", fontSize: 12 }}>
                      Aún no cumples las condiciones para acceder a este nodo.
                    </p>
                  )}
                </div>
              );
            })()}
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

  // ─── Mobile Drawer ───
  const renderMobileDrawer = () => {
    if (!mobileDrawerOpen || !selectedNode) return null;
    return (
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 animate-slide-in-right"
        style={{
          height: "60vh",
          background: "#0A0A14",
          borderTop: "1px solid #1A1A2E",
          borderRadius: "16px 16px 0 0",
          overflowY: "auto",
        }}
      >
        <div className="p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 style={{ color: "#E8E8F0", fontSize: 16, fontWeight: 700 }}>{selectedNode.title}</h3>
            <button onClick={() => { setSelectedNode(null); setMobileDrawerOpen(false); }}>
              <X className="h-4 w-4" style={{ color: "#6666AA" }} />
            </button>
          </div>
          <p style={{ color: "#6666AA", fontSize: 13, marginBottom: 12 }}>{selectedNode.description}</p>
          <div style={{ color: "#69F0AE", fontSize: 14, fontWeight: 600, marginBottom: 12 }}>+{selectedNode.xp} XP</div>
          {nodeStatuses[selectedNode.id] === "available" && (
            <Button className="w-full" style={{ background: PATH_COLORS[selectedNode.pathId], color: "#fff" }}
              onClick={() => handleCompleteNode(selectedNode)}>
              Comenzar
            </Button>
          )}
          {nodeStatuses[selectedNode.id] === "locked" && (
            <div className="rounded p-2 text-xs" style={{ background: "rgba(102,102,170,0.08)", color: "#9999BB", border: "1px dashed rgba(102,102,170,0.3)" }}>
              <Lock className="h-3 w-3 inline mr-1" /> Nodo bloqueado — completa los requisitos para acceder.
            </div>
          )}
          {nodeStatuses[selectedNode.id] === "completed" && (
            <div className="text-center py-2 rounded text-xs" style={{ background: "rgba(105,240,174,0.1)", color: "#69F0AE" }}>✓ Completado</div>
          )}
        </div>
      </div>
    );
  };

  // ─── Mobile path tabs ───
  const renderMobilePathTabs = () => {
    const availablePaths = ALL_PATHS.filter((p) => unlockedPhases.has(p.phase));
    return (
      <div className="lg:hidden flex overflow-x-auto gap-1 px-2 py-1.5" style={{ background: "#08080F", borderBottom: "1px solid #1A1A2E" }}>
        {availablePaths.map((p) => (
          <button
            key={p.id}
            className="flex-shrink-0 rounded-full"
            style={{
              width: 32, height: 32,
              background: selectedPath === p.id ? hexToRgba(PATH_COLORS[p.id], 0.2) : "transparent",
              border: selectedPath === p.id ? `2px solid ${PATH_COLORS[p.id]}` : "2px solid transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
            onClick={() => handleSelectPath(selectedPath === p.id ? null : p.id)}
          >
            <div className="rounded-full" style={{ width: 10, height: 10, background: PATH_COLORS[p.id] }} />
          </button>
        ))}
      </div>
    );
  };

  // Auth check
  if (authLoading) return <div className="min-h-screen flex items-center justify-center" style={{ background: "#050508", color: "#E8E8F0" }}>Cargando...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const currentPhase = (profile?.current_phase as number) ?? 0;

  return (
    <div className="h-screen flex flex-col" style={{ background: "#050508" }}>
      <Navbar />

      {/* Mobile path tabs */}
      {renderMobilePathTabs()}

      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL — Desktop only */}
        <LeftPanel
          nodeStatuses={nodeStatuses}
          unlockedPhases={unlockedPhases}
          selectedPath={selectedPath}
          onSelectPath={handleSelectPath}
          currentPhase={currentPhase}
        />

        {/* CENTER — Canvas */}
        <div
          className="flex-1 relative overflow-hidden"
          style={{ cursor: isDragging ? "grabbing" : "crosshair" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleCanvasClick}
          ref={canvasRef}
        >
          {/* Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)" }}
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
                  width: 400, height: 400,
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
              transition: isDragging ? "none" : "transform 0.5s ease-in-out",
            }}
          >
            {/* Defs for boss gradients */}
            <defs>
              <radialGradient id="bossGradAvail">
                <stop offset="0%" stopColor="#1A0500" />
                <stop offset="100%" stopColor="#050508" />
              </radialGradient>
              <radialGradient id="bossGradDone">
                <stop offset="0%" stopColor="rgba(255,152,0,0.19)" />
                <stop offset="100%" stopColor="#050508" />
              </radialGradient>
              <pattern id="bossGrid" width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M 6 0 L 0 0 0 6" fill="none" stroke="rgba(255,152,0,0.3)" strokeWidth="0.5" />
              </pattern>
              {/* Spin animation */}
              <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            </defs>

            {renderConnections()}
            {ALL_NODES.map(renderNode)}

            {/* ─── Path Emblems — al final de cada path, después del BOSS ─── */}
            {ALL_PATHS.map((p) => {
              const bossNode = NODE_MAP[p.bossId];
              if (!bossNode) return null;
              // Phase 2 class filter: hide if user has chosen a class and path doesn't match
              if (p.phase === 2 && chosenClass && p.classReq && p.classReq !== chosenClass) return null;
              const bossStatus = (nodeStatuses[p.bossId] || "locked") as NodeStatus;
              const inPath = !selectedPath || selectedPath === p.id;
              return (
                <PathEmblem
                  key={`emblem-${p.id}`}
                  pathId={p.id}
                  pathName={p.name}
                  bossNode={bossNode}
                  status={bossStatus}
                  isInSelectedPath={inPath}
                  selectedPath={selectedPath}
                  centerX={CENTER_X}
                  centerY={CENTER_Y}
                />
              );
            })}
          </svg>

          {/* Zoom controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <Button variant="outline" size="icon" onClick={() => setZoom((z) => Math.min(2.5, z + 0.15))}
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setZoom((z) => Math.max(0.3, z - 0.15))}
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={centerView}
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}>
              <Crosshair className="h-4 w-4" />
            </Button>
          </div>

          {/* Minimap — desktop only */}
          <div
            className="absolute bottom-4 left-4 rounded-lg overflow-hidden hidden lg:block"
            style={{
              width: 160, height: 120,
              background: "rgba(5,5,10,0.9)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <svg width={160} height={120} viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}>
              {ALL_NODES.map((node) => {
                const pos = getNodeScreenPos(node);
                const status = nodeStatuses[node.id] || "locked";
                const color = status === "completed" ? PATH_COLORS[node.pathId] : status === "available" ? "#444" : "#222";
                return <circle key={node.id} cx={pos.x} cy={pos.y} r={node.type === "boss" ? 8 : 4} fill={color} />;
              })}
              <rect
                x={-pan.x / zoom} y={-pan.y / zoom}
                width={(canvasRef.current?.clientWidth ?? 800) / zoom}
                height={(canvasRef.current?.clientHeight ?? 600) / zoom}
                fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={4}
              />
            </svg>
          </div>
        </div>

        {/* RIGHT PANEL — Desktop only */}
        {renderSidePanel()}
      </div>

      {/* Mobile drawer */}
      {renderMobileDrawer()}

      {/* Boss Modal */}
      {bossModalNode && (
        <BossModal
          node={bossModalNode}
          status={(nodeStatuses[bossModalNode.id] || "locked") as "locked" | "available" | "completed"}
          missingRequirements={getMissingRequirements(bossModalNode)}
          onEngage={() => handleCompleteNode(bossModalNode)}
          onClose={() => setBossModalNode(null)}
        />
      )}
    </div>
  );
};

export default StudyCatalog;
