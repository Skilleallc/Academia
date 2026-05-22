import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Filter, Flame, Swords, Map, LayoutList } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ALL_PATHS, NODE_MAP, PATH_COLORS, NodeStatus, PathId, TreeNode,
} from "@/data/careerTreeData";
import { useAuth } from "@/context/AuthContext";
import { useUserExperience } from "@/hooks/useUserExperience";

// Paths principales (Fase 1) — los 4 core para el filtro visual
const CORE_PATHS: { id: PathId; name: string; label: string }[] = [
  { id: "identity", name: "IDENTITY", label: "Marca Personal" },
  { id: "vanguard", name: "VANGUARD", label: "Comunicación Global" },
  { id: "ghost", name: "GHOST", label: "Presencia Digital" },
  { id: "oracle", name: "ORACLE", label: "Estrategia de Mercado" },
];

export type TreeViewMode = "map" | "classic";

interface SkillTreeSidebarProps {
  currentPhase: number;
  totalXp: number;
  streak: number;
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  pathFilters: Record<PathId, boolean>;
  onTogglePathFilter: (id: PathId) => void;
  onEngageBoss: (node: TreeNode) => void;
  viewMode: TreeViewMode;
  onChangeView: (mode: TreeViewMode) => void;
}

export const SkillTreeSidebar: React.FC<SkillTreeSidebarProps> = ({
  currentPhase, streak, nodeStatuses, unlockedPhases, pathFilters, onTogglePathFilter, onEngageBoss,
  viewMode, onChangeView,
}) => {
  const { user } = useAuth();
  const { data: exp } = useUserExperience(user?.id);

  const level = exp?.level ?? 1;
  const xpIntoLevel = exp?.currentXP ?? 0;
  const xpSpan = Math.max(1, exp?.xpToNextLevel ?? 1);
  const xpPct = Math.min(100, Math.round((xpIntoLevel / xpSpan) * 100));
  const totalXp = exp?.total_xp_earned ?? 0;

  const findAvailableBoss = (): TreeNode | null => {
    const anyPath = ALL_PATHS.find(
      (p) => nodeStatuses[p.bossId] === "available" && unlockedPhases.has(p.phase)
    );
    return anyPath ? NODE_MAP[anyPath.bossId] ?? null : null;
  };
  const activeBoss = findAvailableBoss();

  return (
    <aside
      className="hidden lg:flex flex-col flex-shrink-0 bg-white border-r border-slate-200 overflow-y-auto"
      style={{ width: 280 }}
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: "Syne, sans-serif", letterSpacing: 0.5 }}>
          Mi Mapa
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">Fase {currentPhase} · Tu progreso</p>
      </div>

      {/* View mode toggle */}
      <div className="px-5 pt-4">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100">
          <button
            onClick={() => onChangeView("map")}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
              viewMode === "map" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Map className="h-3.5 w-3.5" /> Mapa
          </button>
          <button
            onClick={() => onChangeView("classic")}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
              viewMode === "classic" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <LayoutList className="h-3.5 w-3.5" /> Clásica
          </button>
        </div>
      </div>



      {/* Level + XP card */}
      <div className="px-5 pt-4">
        <div className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 p-4">
          <div className="flex items-end justify-between mb-3">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Nivel</div>
              <div className="text-3xl font-bold text-slate-900 leading-none mt-1" style={{ fontFamily: "Syne, sans-serif" }}>
                {level}
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-orange-50 border border-orange-200">
              <Flame className="h-3 w-3 text-orange-500" />
              <span className="text-xs font-bold text-orange-600">{streak}</span>
            </div>
          </div>
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${xpPct}%`, background: "linear-gradient(90deg,#3B82F6,#8B5CF6)" }}
            />
          </div>
          <div className="flex items-center justify-between mt-2 text-[11px]">
            <span className="font-mono text-slate-600">{xpIntoLevel} / {xpSpan} XP</span>
            <span className="text-slate-400">{xpPct}%</span>
          </div>
          <div className="mt-2 text-[10px] text-slate-400 font-mono">Total: {totalXp} XP</div>
        </div>
      </div>

      {/* Progress per Path */}
      <div className="px-5 pt-5">
        <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3">
          Progreso por Path
        </h3>
        <div className="space-y-3">
          {CORE_PATHS.map((p) => {
            const path = ALL_PATHS.find((x) => x.id === p.id);
            if (!path) return null;
            const total = path.nodeIds.length;
            const completed = path.nodeIds.filter((id) => nodeStatuses[id] === "completed").length;
            const pct = total > 0 ? (completed / total) * 100 : 0;
            const color = PATH_COLORS[p.id];
            return (
              <div key={p.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                    <span className="text-xs font-bold text-slate-700" style={{ letterSpacing: 0.5 }}>
                      {p.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">{completed}/{total}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="px-5 pt-5">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-3.5 w-3.5 text-slate-500" />
          <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            Filtrar Paths
          </h3>
        </div>
        <div className="space-y-2">
          {CORE_PATHS.map((p) => {
            const color = PATH_COLORS[p.id];
            const checked = pathFilters[p.id] ?? true;
            return (
              <label
                key={p.id}
                className="flex items-center gap-2.5 px-2 py-1.5 rounded-md hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onTogglePathFilter(p.id)}
                  className="h-3.5 w-3.5 rounded border-slate-300"
                  style={{ accentColor: color }}
                />
                <span className="text-xs font-semibold text-slate-700">{p.name}</span>
                <span className="text-[10px] text-slate-400 ml-auto">{p.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Active BOSS */}
      {activeBoss && (
        <div className="px-5 pt-5">
          <button
            onClick={() => onEngageBoss(activeBoss)}
            className="w-full text-left rounded-xl border border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 px-3 py-2.5 hover:border-amber-400 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-2 mb-1">
              <Swords className="h-3 w-3 text-amber-600" />
              <span className="text-[9px] uppercase tracking-widest font-bold text-amber-700">
                BOSS disponible
              </span>
            </div>
            <div className="text-xs font-bold text-slate-800 truncate" style={{ fontFamily: "Syne, sans-serif" }}>
              {activeBoss.title}
            </div>
          </button>
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Help button */}
      <div className="px-5 pt-5 pb-5">
        <Button asChild variant="outline" className="w-full justify-start gap-2 border-slate-200 text-slate-700 hover:bg-slate-50">
          <Link to="/academy?tab=guide">
            <BookOpen className="h-4 w-4" />
            Guía del Sistema
          </Link>
        </Button>
      </div>
    </aside>
  );
};

export default SkillTreeSidebar;
