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
import { ExperienceService } from "@/services/experienceService";
import { XPGainAnimation } from "@/components/experience/XPGainAnimation";
import { LevelUpModal } from "@/components/experience/LevelUpModal";
import { TraitUnlockedModal, TraitData } from "@/components/experience/TraitUnlockedModal";
import Navbar from "@/components/Navbar";
import RightPanel from "@/components/tree/RightPanel";
import PathSelector from "@/components/tree/PathSelector";
import TreeHUD from "@/components/tree/TreeHUD";
import BossModal from "@/components/tree/BossModal";
import PathEmblem from "@/components/tree/PathEmblem";
import SkillTreeSidebar, { TreeViewMode } from "@/components/tree/SkillTreeSidebar";
import ClassicTreeView from "@/components/tree/ClassicTreeView";
import { Lock, X, ZoomIn, ZoomOut, Crosshair, BookOpen, Video, ClipboardList, PenLine, Sparkles, Trophy, Clock, Award, Swords, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useQueryClient } from "@tanstack/react-query";

// Descripciones breves de cada path (contenido, no estructura)
const PATH_DESCRIPTIONS: Record<string, string> = {
  archetype: "Descubre tu arquetipo profesional: Navigator o Architect.",
  identity: "Define quién eres profesionalmente y qué te diferencia.",
  vanguard: "Prepárate para el mercado global e internacional.",
  ghost: "Construye tu presencia digital y reputación pública.",
  oracle: "Aprende a anticipar tendencias y leer el mercado.",
  nav_productivity: "Sistemas y hábitos de productividad de alto rendimiento.",
  nav_communication: "Comunicación efectiva en equipos remotos y multiculturales.",
  nav_collaboration: "Trabajo en equipo y dinámicas colaborativas.",
  nav_sage: "Mentoría y transferencia de conocimiento.",
  arch_hunter: "Detecta oportunidades y problemas de alto impacto.",
  arch_synthesizer: "Sintetiza información compleja en decisiones claras.",
  arch_protocol: "Diseña protocolos y procesos escalables.",
  arch_strategy: "Estrategia de carrera a largo plazo.",
  guild: "Únete a una guild y construye tu red profesional.",
};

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
  const isMobile = useIsMobile();
  const canvasRef = useRef<HTMLDivElement>(null);

  // Zoom limits — mobile permite alejar más para ver el árbol completo
  const MIN_ZOOM = isMobile ? 0.4 : 0.7;
  const MAX_ZOOM = 2.5;
  const INITIAL_ZOOM = isMobile ? 0.5 : 1.0;

  // State
  const [zoom, setZoom] = useState(INITIAL_ZOOM);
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

  // Path visibility filters (sidebar) — default all visible
  const [pathFilters, setPathFilters] = useState<Record<string, boolean>>({
    identity: true, vanguard: true, ghost: true, oracle: true,
  });
  const togglePathFilter = (id: PathId) =>
    setPathFilters((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }));

  // Mobile drawer
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Sidebar collapse (desktop)
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // View mode (mapa vs clásica) — persistido
  const [viewMode, setViewMode] = useState<TreeViewMode>(() => {
    if (typeof window === "undefined") return "map";
    return (localStorage.getItem("skillea_tree_view") as TreeViewMode) || "map";
  });
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("skillea_tree_view", viewMode);
  }, [viewMode]);

  // XP / level / trait UI state
  const [xpAnim, setXpAnim] = useState<{ amount: number; breakdown: string[]; key: number } | null>(null);
  const [levelUpData, setLevelUpData] = useState<{ newLevel: number } | null>(null);
  const [unlockedTrait, setUnlockedTrait] = useState<TraitData | null>(null);
  const queryClient = useQueryClient();

  // Load progress from Supabase
  useEffect(() => {
    if (!user) return;
    loadProgress();
    onSessionStarted(user.id);
  }, [user]);

  // Adjust initial zoom on mobile after the breakpoint hook resolves
  const didInitZoomRef = useRef(false);
  useEffect(() => {
    if (didInitZoomRef.current) return;
    didInitZoomRef.current = true;
    setZoom(INITIAL_ZOOM);
  }, [INITIAL_ZOOM]);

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
    if (status !== "available") return;

    const isBoss = node.type === "boss";
    if (isBoss) {
      await onBossCompleted(user.id, node.id, true);
    } else {
      await onNodeCompleted(user.id, node.id, node.pathId, node.phase);
    }
    if (node.id === "0-3") {
      await supabase.from("profiles").update({ archetype: "navigator" }).eq("id", user.id);
    }

    // Award XP via the new experience system
    try {
      const userTraits = await ExperienceService.getUserTraits(user.id);
      const traitMults = ExperienceService.calculateTraitMultipliers(
        userTraits as Array<{ trait: { effect_type: string; effect_value: number; effect_scope: string | null } | null }>,
        `path_${node.pathId}`,
        true, // assume perfect score until granular scoring exists
      );
      const streakCurrent = (profile?.streak_current as number) ?? 0;
      const streakBonus = Math.min(streakCurrent * 0.05, 0.5); // 5% per day, cap 50%

      const result = await ExperienceService.awardXP(
        user.id,
        node.id,
        isBoss ? "boss" : "regular",
        true,
        true,
        false,
        {
          streakBonus,
          traitBonuses: traitMults,
          synergyBonus: 0,
          prestigeBonus: 0,
        },
      );

      if (result.success) {
        setXpAnim({ amount: result.xpGained, breakdown: result.breakdown, key: Date.now() });
        if (result.leveledUp) {
          setTimeout(() => setLevelUpData({ newLevel: result.newLevel }), 1200);
        }
        queryClient.invalidateQueries({ queryKey: ["user-experience", user.id] });
      }

      // Unlock trait if BOSS
      if (isBoss) {
        const trait = await ExperienceService.getTraitForBoss(node.id);
        if (trait) {
          const ok = await ExperienceService.unlockTrait(user.id, trait.id, node.id);
          if (ok) {
            setTimeout(() => setUnlockedTrait({
              id: trait.id, name: trait.name, description: trait.description, icon: trait.icon,
            }), result.leveledUp ? 3500 : 1800);
            queryClient.invalidateQueries({ queryKey: ["user-traits", user.id] });
          }
        }
      }
    } catch (e) {
      console.error("XP/trait flow error", e);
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

  // Touch handlers — pan + pinch zoom
  const touchStateRef = useRef<{ pinchDist: number; pinchZoom: number } | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest(".node-element")) return;
    if (e.touches.length === 1) {
      const t = e.touches[0];
      setIsDragging(true);
      setDragStart({ x: t.clientX - pan.x, y: t.clientY - pan.y });
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchStateRef.current = { pinchDist: Math.hypot(dx, dy), pinchZoom: zoom };
      setIsDragging(false);
    }
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging) {
      const t = e.touches[0];
      setPan({ x: t.clientX - dragStart.x, y: t.clientY - dragStart.y });
    } else if (e.touches.length === 2 && touchStateRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / touchStateRef.current.pinchDist;
      setZoom(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, touchStateRef.current.pinchZoom * ratio)));
    }
  };
  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStateRef.current = null;
  };

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z - e.deltaY * 0.001)));
  }, [MIN_ZOOM]);

  useEffect(() => {
    const el = canvasRef.current;
    if (el) el.addEventListener("wheel", handleWheel, { passive: false });
    return () => { if (el) el.removeEventListener("wheel", handleWheel); };
  }, [handleWheel]);

  const centerView = () => { setPan({ x: 0, y: 0 }); setZoom(INITIAL_ZOOM); };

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

    // Sidebar path filter — hide nodes whose core path is toggled off
    // (phase hubs, archetype path and non-core paths are always visible)
    if (node.type !== "phase_hub" && node.pathId in pathFilters && pathFilters[node.pathId] === false) {
      return null;
    }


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
    const r = isBoss ? 32 : node.type === "phase_hub" ? 34 : node.type === "keystone" ? 24 : 18;

    let fill = "#141B2E";
    let stroke = "rgba(148,163,184,0.35)";
    let strokeW = 1.25;
    let glowFilter = "";
    let opacity = status === "locked" ? 0.65 : 1;

    if (status === "available") {
      fill = hexToRgba(pathColor, 0.22);
      stroke = hexToRgba(pathColor, 0.95);
      strokeW = 1.75;
      const glowSize = selectedPath && inPath ? 20 : 12;
      glowFilter = `drop-shadow(0 0 ${glowSize}px ${hexToRgba(pathColor, selectedPath && inPath ? 0.9 : 0.55)})`;
    } else if (status === "completed") {
      fill = hexToRgba(pathColor, 0.4);
      stroke = pathColor;
      strokeW = 2.25;
      const glowSize = selectedPath && inPath ? 26 : 16;
      glowFilter = `drop-shadow(0 0 ${glowSize}px ${hexToRgba(pathColor, selectedPath && inPath ? 1 : 0.75)}) drop-shadow(0 0 ${glowSize * 2}px ${hexToRgba(pathColor, 0.28)})`;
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
          fontSize={isBoss ? 15 : status === "completed" ? 13 : 12}
          fill={status === "completed" ? "#fff" : status === "available" ? "#E2E8F0" : "#94A3B8"}
          style={{ pointerEvents: "none", fontWeight: 600 }}
        >
          {iconChar}
        </text>

        {/* Boss labels */}
        {isBoss && (
          <>
            <g>
              <rect
                x={pos.x - 28} y={pos.y - 44}
                width={56} height={18}
                rx={3}
                fill="rgba(0,0,0,0.6)"
              />
              <text
                x={pos.x} y={pos.y - 30}
                textAnchor="middle"
                fontSize={11}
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
              fontSize={12}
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
            x={pos.x} y={pos.y + r + 16}
            textAnchor="middle"
            fontSize={node.type === "phase_hub" ? 15 : 13}
            fill={pathColor}
            fontWeight={700}
            stroke="rgba(0,0,0,0.7)"
            strokeWidth={3}
            paintOrder="stroke"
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

        let strokeColor = "rgba(148,163,184,0.25)";
        let strokeWidth = 1.25;
        let dashArray = "5 6";
        let lineOpacity = 0.7;

        if (fromStatus === "completed" && toStatus === "available") {
          strokeColor = hexToRgba(pathColor, 0.85);
          strokeWidth = 2;
          dashArray = "none";
          lineOpacity = 1;
        } else if (fromStatus === "completed" && toStatus === "completed") {
          strokeColor = hexToRgba(pathColor, 0.95);
          strokeWidth = 2.5;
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

  // Side panel ahora se renderiza vía <RightPanel /> directamente en el JSX final.

  // ─── Mobile Drawer (franja lateral, contenido enriquecido) ───
  const renderMobileDrawer = () => {
    if (!mobileDrawerOpen || !selectedNode) return null;

    const getMeta = (n: TreeNode) => {
      if (n.type === "boss") return { label: "Reto Boss", icon: Swords, duration: "~30 min" };
      if (n.type === "phase_hub") return { label: "Hito de fase", icon: Sparkles, duration: "~2 min" };
      if (n.type === "passive") return { label: "Pasivo", icon: Sparkles, duration: "—" };
      switch (n.activityType) {
        case "quiz": return { label: "Prueba", icon: ClipboardList, duration: "~10 min" };
        case "survey": return { label: "Encuesta", icon: ClipboardList, duration: "~8 min" };
        case "result": return { label: "Lectura", icon: BookOpen, duration: "~5 min" };
        case "exercise": return { label: "Ejercicio", icon: PenLine, duration: "~15 min" };
        case "video": return { label: "Video", icon: Video, duration: "~12 min" };
        default: return { label: "Contenido", icon: BookOpen, duration: "~10 min" };
      }
    };
    const meta = getMeta(selectedNode);
    const MetaIcon = meta.icon;
    const pathColor = PATH_COLORS[selectedNode.pathId] || "#666";
    const status = nodeStatuses[selectedNode.id] || "locked";

    return (
      <>
        {/* Backdrop tap-to-close, no oscurece toda la pantalla */}
        <div
          className="lg:hidden fixed inset-0 z-30"
          style={{ background: "rgba(0,0,0,0.35)" }}
          onClick={() => { setSelectedNode(null); setMobileDrawerOpen(false); }}
        />
        <div
          className="lg:hidden fixed top-0 right-0 bottom-0 z-40 flex flex-col"
          style={{
            width: "min(86vw, 300px)",
            background: "#0A0A14",
            borderLeft: "1px solid #1A1A2E",
            boxShadow: "-8px 0 24px rgba(0,0,0,0.5)",
            overflowY: "auto",
            overscrollBehavior: "contain",
          }}
        >
          <div className="p-3">
            {/* Header */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-1 mb-1.5">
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
                <h3 style={{ color: "#E8E8F0", fontSize: 14, fontWeight: 700, fontFamily: "Syne, sans-serif", lineHeight: 1.25, wordBreak: "break-word" }}>
                  {selectedNode.title}
                </h3>
              </div>
              <button onClick={() => { setSelectedNode(null); setMobileDrawerOpen(false); }} className="flex-shrink-0" aria-label="Cerrar">
                <X className="h-4 w-4" style={{ color: "#9999BB" }} />
              </button>
            </div>

            {/* Meta */}
            <div className="grid grid-cols-3 gap-1 mb-2.5">
              <div className="flex items-center gap-1 px-1.5 py-1 rounded min-w-0" style={{ background: "rgba(255,255,255,0.04)" }}>
                <MetaIcon className="h-3 w-3 flex-shrink-0" style={{ color: pathColor }} />
                <span style={{ color: "#E8E8F0", fontSize: 9, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{meta.label}</span>
              </div>
              <div className="flex items-center gap-1 px-1.5 py-1 rounded min-w-0" style={{ background: "rgba(255,255,255,0.04)" }}>
                <Clock className="h-3 w-3 flex-shrink-0" style={{ color: "#9999BB" }} />
                <span style={{ color: "#E8E8F0", fontSize: 9, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{meta.duration}</span>
              </div>
              <div className="flex items-center justify-center gap-1 px-1.5 py-1 rounded" style={{ background: "rgba(105,240,174,0.1)" }}>
                <Award className="h-3 w-3 flex-shrink-0" style={{ color: "#69F0AE" }} />
                <span style={{ color: "#69F0AE", fontSize: 9, fontWeight: 700 }}>{selectedNode.xp}XP</span>
              </div>
            </div>

            {/* Descripción */}
            <div className="mb-2.5">
              <div style={{ color: "#6666AA", fontSize: 9, fontWeight: 700, letterSpacing: 1.3, marginBottom: 4 }}>CONTENIDO</div>
              <p style={{ color: "#C5C5DC", fontSize: 11, lineHeight: 1.45, wordBreak: "break-word" }}>
                {selectedNode.description}
              </p>
            </div>

            {/* Dimensiones */}
            {selectedNode.dimensionDeltas.length > 0 && (
              <div className="mb-2.5">
                <div style={{ color: "#6666AA", fontSize: 9, fontWeight: 700, letterSpacing: 1.3, marginBottom: 4 }}>IMPACTA</div>
                <div className="flex flex-wrap gap-1">
                  {selectedNode.dimensionDeltas.map((d) => {
                    const dim = DIMENSION_MAP[d.dimension];
                    const label = dim?.label || d.dimension;
                    return (
                      <span key={d.dimension} className="text-[9px] px-1.5 py-0.5 rounded" style={{
                        background: "rgba(200,169,110,0.12)", color: "#C8A96E",
                      }}>
                        {label} <span style={{ color: "#69F0AE", fontWeight: 600 }}>+{d.delta}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Acción / estado */}
            {status === "available" && (
              <Button
                className="w-full h-9 text-xs"
                style={{ background: pathColor, color: "#fff" }}
                onClick={() => handleCompleteNode(selectedNode)}
              >
                Comenzar
              </Button>
            )}
            {status === "completed" && (
              <div className="rounded p-2.5" style={{
                background: "linear-gradient(135deg, rgba(105,240,174,0.12), rgba(200,169,110,0.08))",
                border: "1px solid rgba(105,240,174,0.25)",
              }}>
                <div className="flex items-center gap-1.5 mb-2">
                  <Trophy className="h-3.5 w-3.5" style={{ color: "#FFD700" }} />
                  <span style={{ color: "#69F0AE", fontSize: 10, fontWeight: 700, letterSpacing: 1 }}>COMPLETADO</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div style={{ color: "#6666AA", fontSize: 8, letterSpacing: 1 }}>SCORE</div>
                    <div style={{ color: "#FFD700", fontSize: 14, fontWeight: 700, fontFamily: "monospace" }}>
                      100<span style={{ fontSize: 9, color: "#9999BB" }}>/100</span>
                    </div>
                  </div>
                  <div>
                    <div style={{ color: "#6666AA", fontSize: 8, letterSpacing: 1 }}>XP</div>
                    <div style={{ color: "#69F0AE", fontSize: 14, fontWeight: 700, fontFamily: "monospace" }}>+{selectedNode.xp}</div>
                  </div>
                </div>
              </div>
            )}
            {status === "locked" && (() => {
              const { phaseLocked, missingNodes } = getMissingRequirements(selectedNode);
              return (
                <div className="rounded p-2" style={{
                  background: "rgba(102,102,170,0.08)",
                  border: "1px dashed rgba(102,102,170,0.3)",
                }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Lock className="h-3 w-3" style={{ color: "#9999BB" }} />
                    <span style={{ color: "#9999BB", fontSize: 10, fontWeight: 600, letterSpacing: 1 }}>BLOQUEADO</span>
                  </div>
                  {phaseLocked && (
                    <p style={{ color: "#9999BB", fontSize: 10, marginBottom: 4 }}>
                      Fase {selectedNode.phase} aún no desbloqueada.
                    </p>
                  )}
                  {missingNodes.length > 0 && (
                    <ul className="space-y-0.5">
                      {missingNodes.slice(0, 3).map((m) => (
                        <li key={m.id} style={{ color: "#E8E8F0", fontSize: 10, wordBreak: "break-word" }}>• {m.title}</li>
                      ))}
                      {missingNodes.length > 3 && (
                        <li style={{ color: "#6666AA", fontSize: 10 }}>+{missingNodes.length - 3} más</li>
                      )}
                    </ul>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </>
    );
  };

  // ─── Mobile path tabs ───
  const renderMobilePathTabs = () => {
    const availablePaths = ALL_PATHS.filter((p) => unlockedPhases.has(p.phase));
    const activePath = selectedPath ? PATH_MAP[selectedPath] : null;
    const activeDesc = selectedPath ? PATH_DESCRIPTIONS[selectedPath] : null;
    return (
      <div className="lg:hidden" style={{ background: "#08080F", borderBottom: "1px solid #1A1A2E" }}>
        <div className="flex overflow-x-auto gap-2 px-2 py-2">
          {availablePaths.map((p) => {
            const active = selectedPath === p.id;
            return (
              <button
                key={p.id}
                className="flex-shrink-0 rounded-full flex items-center gap-1.5 px-2.5 py-1.5"
                style={{
                  background: active ? hexToRgba(PATH_COLORS[p.id], 0.18) : "rgba(255,255,255,0.03)",
                  border: active ? `1.5px solid ${PATH_COLORS[p.id]}` : "1.5px solid transparent",
                }}
                onClick={() => handleSelectPath(active ? null : p.id)}
              >
                <span className="rounded-full" style={{ width: 8, height: 8, background: PATH_COLORS[p.id] }} />
                <span style={{ color: active ? PATH_COLORS[p.id] : "#9999BB", fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>
                  {p.name}
                </span>
              </button>
            );
          })}
        </div>
        {activePath && activeDesc && (
          <div className="px-3 pb-2" style={{ color: "#9999BB", fontSize: 11, lineHeight: 1.4, fontStyle: "italic" }}>
            <span style={{ color: PATH_COLORS[activePath.id], fontWeight: 700, fontStyle: "normal" }}>{activePath.name}:</span> {activeDesc}
          </div>
        )}
      </div>
    );
  };

  // Auth check
  if (authLoading) return <div className="min-h-screen flex items-center justify-center" style={{ background: "#050508", color: "#E8E8F0" }}>Cargando...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const currentPhase = (profile?.current_phase as number) ?? 0;

  return (
    <div className="h-screen flex flex-col" style={{ background: viewMode === "classic" ? "#f8fafc" : "#0B1220" }}>
      <Navbar />

      {/* Mobile path tabs (solo en mapa) */}
      {viewMode === "map" && renderMobilePathTabs()}

      {/* Mobile view toggle */}
      <div className="lg:hidden flex items-center justify-center gap-1 p-2 bg-white border-b border-slate-200">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 w-full max-w-xs">
          <button
            onClick={() => setViewMode("map")}
            className={`py-1.5 rounded-md text-xs font-semibold transition-all ${
              viewMode === "map" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >Mapa</button>
          <button
            onClick={() => setViewMode("classic")}
            className={`py-1.5 rounded-md text-xs font-semibold transition-all ${
              viewMode === "classic" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
            }`}
          >Clásica</button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Toggle sidebar (desktop) — siempre visible */}
        <button
          onClick={() => setSidebarOpen((v) => !v)}
          className="hidden lg:flex items-center gap-1.5 absolute top-3 z-30 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all shadow-sm"
          style={{
            left: sidebarOpen ? 280 - 16 : 12,
            background: viewMode === "classic" ? "#ffffff" : "rgba(15,23,42,0.9)",
            border: viewMode === "classic" ? "1px solid #e2e8f0" : "1px solid rgba(148,163,184,0.25)",
            color: viewMode === "classic" ? "#0f172a" : "#E2E8F0",
            backdropFilter: "blur(8px)",
          }}
          title={sidebarOpen ? "Ocultar estadísticas" : "Mostrar estadísticas"}
        >
          {sidebarOpen ? <PanelLeftClose className="h-3.5 w-3.5" /> : <PanelLeftOpen className="h-3.5 w-3.5" />}
          <span>{sidebarOpen ? "Ocultar" : "Mostrar"}</span>
        </button>

        {/* LEFT — White sidebar (desktop only, collapsible) */}
        {sidebarOpen && (
          <SkillTreeSidebar
            currentPhase={currentPhase}
            totalXp={(profile?.total_xp as number) ?? 0}
            streak={(profile?.streak_current as number) ?? 0}
            nodeStatuses={nodeStatuses}
            unlockedPhases={unlockedPhases}
            pathFilters={pathFilters as Record<PathId, boolean>}
            onTogglePathFilter={togglePathFilter}
            onEngageBoss={(node) => setBossModalNode(node)}
            viewMode={viewMode}
            onChangeView={setViewMode}
          />
        )}

        {viewMode === "classic" ? (
          <div className="flex-1 overflow-hidden">
            <ClassicTreeView
              nodeStatuses={nodeStatuses}
              unlockedPhases={unlockedPhases}
              pathFilters={pathFilters}
              chosenClass={chosenClass}
              onNodeClick={(n) => { setSelectedNode(n); setMobileDrawerOpen(true); }}
              onEngageBoss={(n) => setBossModalNode(n)}
            />
          </div>
        ) : (
          <></>
        )}
        {viewMode === "map" && (
        /* CENTER — Canvas */

        <div
          className="flex-1 relative overflow-hidden"
          style={{ cursor: isDragging ? "grabbing" : "crosshair", touchAction: "none" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={handleCanvasClick}
          ref={canvasRef}
        >
          {/* Grid pattern background — subtle */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(rgba(148,163,184,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.09) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Ambient floating particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full animate-float"
                style={{
                  left: `${(i * 73) % 100}%`,
                  top: `${(i * 41) % 100}%`,
                  width: `${2 + (i % 3)}px`,
                  height: `${2 + (i % 3)}px`,
                  background: ["#F43F5E", "#3B82F6", "#8B5CF6", "#10B981"][i % 4],
                  opacity: 0.12,
                  animationDelay: `${i * 0.8}s`,
                  animationDuration: `${10 + (i % 5) * 2}s`,
                }}
              />
            ))}
          </div>

          {/* Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }}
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
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            overflow="visible"
            style={{
              overflow: "visible",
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
          {/* Path selector — top-right, just before the right panel (desktop only) */}
          <PathSelector
            className="absolute top-3 right-3 hidden lg:block z-20"
            selectedPath={selectedPath}
            onSelectPath={handleSelectPath}
            unlockedPhases={unlockedPhases}
            nodeStatuses={nodeStatuses}
          />

          {/* Zoom controls */}
          <div className="absolute bottom-3 right-3 flex flex-col gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2">
            <Button variant="outline" size="icon" onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.15))}
              className="h-9 w-9 sm:h-10 sm:w-10"
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 0.15))}
              className="h-9 w-9 sm:h-10 sm:w-10"
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={centerView}
              className="h-9 w-9 sm:h-10 sm:w-10"
              style={{ background: "#0A0A14", borderColor: "#1A1A2E", color: "#E8E8F0" }}>
              <Crosshair className="h-4 w-4" />
            </Button>
          </div>

          {/* Sidebar toggle — desktop only */}
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="hidden lg:flex items-center gap-1.5 absolute top-4 left-4 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all"
            style={{
              background: "rgba(15,23,42,0.85)",
              border: "1px solid rgba(148,163,184,0.25)",
              color: "#E2E8F0",
              backdropFilter: "blur(8px)",
            }}
            title={sidebarOpen ? "Ocultar panel" : "Mostrar panel"}
          >
            {sidebarOpen ? <PanelLeftClose className="h-3.5 w-3.5" /> : <PanelLeftOpen className="h-3.5 w-3.5" />}
            <span>{sidebarOpen ? "Ocultar" : "Mostrar"} estadísticas</span>
          </button>


          {/* HUD inferior — solo mobile (en desktop el sidebar lo reemplaza) */}
          <div className="lg:hidden">
            <TreeHUD
              currentPhase={currentPhase}
              totalXp={(profile?.total_xp as number) ?? 0}
              streak={(profile?.streak_current as number) ?? 0}
              nodeStatuses={nodeStatuses}
              unlockedPhases={unlockedPhases}
              onEngageBoss={(node) => setBossModalNode(node)}
            />
          </div>
        </div>
        )}


        {/* RIGHT PANEL — solo cuando hay nodo seleccionado */}
        {selectedNode && (
          <RightPanel
            nodeStatuses={nodeStatuses}
            unlockedPhases={unlockedPhases}
            selectedPath={selectedPath}
            onSelectPath={handleSelectPath}
            selectedNode={selectedNode}
            onClearSelectedNode={() => setSelectedNode(null)}
            onCompleteNode={handleCompleteNode}
            getMissingRequirements={getMissingRequirements}
            totalXp={(profile?.total_xp as number) ?? 0}
            streak={(profile?.streak_current as number) ?? 0}
            currentPhase={currentPhase}
          />
        )}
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

      {/* XP gain floating toast */}
      {xpAnim && (
        <XPGainAnimation
          key={xpAnim.key}
          amount={xpAnim.amount}
          breakdown={xpAnim.breakdown}
          onComplete={() => setXpAnim(null)}
        />
      )}

      {/* Level up modal */}
      <LevelUpModal
        isOpen={!!levelUpData}
        onClose={() => setLevelUpData(null)}
        newLevel={levelUpData?.newLevel ?? 0}
      />

      {/* Trait unlocked modal */}
      <TraitUnlockedModal
        isOpen={!!unlockedTrait}
        onClose={() => setUnlockedTrait(null)}
        trait={unlockedTrait}
      />
    </div>
  );
};

export default StudyCatalog;
