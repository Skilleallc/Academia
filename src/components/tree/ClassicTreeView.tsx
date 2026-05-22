import React, { useState } from "react";
import {
  ALL_PATHS, NODE_MAP, PATH_COLORS, PHASES, NodeStatus, PathId, TreeNode, ClassChoice,
} from "@/data/careerTreeData";
import {
  BookOpen, Video, ClipboardList, PenLine, Swords, Lock, Check, Sparkles, ChevronDown, ChevronRight, Trophy,
} from "lucide-react";

interface ClassicTreeViewProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  pathFilters: Record<string, boolean>;
  chosenClass: ClassChoice | null;
  onNodeClick: (node: TreeNode) => void;
  onEngageBoss: (node: TreeNode) => void;
}

function iconForNode(node: TreeNode) {
  if (node.type === "boss") return Swords;
  if (node.type === "phase_hub") return Sparkles;
  switch (node.activityType) {
    case "quiz":
    case "survey":
      return ClipboardList;
    case "video":
      return Video;
    case "exercise":
      return PenLine;
    case "result":
    case undefined:
    default:
      return BookOpen;
  }
}

const statusBadge = (status: NodeStatus) => {
  if (status === "completed")
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
        <Check className="h-3 w-3" /> Completado
      </span>
    );
  if (status === "available")
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
        Disponible
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
      <Lock className="h-3 w-3" /> Bloqueado
    </span>
  );
};

const ClassicTreeView: React.FC<ClassicTreeViewProps> = ({
  nodeStatuses, unlockedPhases, pathFilters, chosenClass, onNodeClick, onEngageBoss,
}) => {
  const [openPhases, setOpenPhases] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true, 3: true });
  const togglePhase = (p: number) => setOpenPhases((s) => ({ ...s, [p]: !s[p] }));

  return (
    <div className="h-full overflow-y-auto bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <header className="mb-2">
          <h1 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "Syne, sans-serif" }}>
            Catálogo de Estudio
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Vista clásica · Avanza por fases y completa los módulos para subir de nivel.
          </p>
        </header>

        {PHASES.map((phase) => {
          const phaseUnlocked = unlockedPhases.has(phase.phase);
          const isOpen = openPhases[phase.phase] ?? true;

          // Paths visibles en esta fase (respetando filtros y class choice)
          const visiblePaths = phase.pathIds
            .map((pid) => ALL_PATHS.find((p) => p.id === pid))
            .filter((p): p is NonNullable<typeof p> => !!p)
            .filter((p) => {
              if (p.id in pathFilters && pathFilters[p.id] === false) return false;
              if (phase.phase === 2 && chosenClass && p.classReq && p.classReq !== chosenClass) return false;
              return true;
            });

          if (visiblePaths.length === 0) return null;

          // Stats fase
          const allNodeIds = visiblePaths.flatMap((p) => [...p.nodeIds, p.bossId]);
          const completed = allNodeIds.filter((id) => nodeStatuses[id] === "completed").length;
          const total = allNodeIds.length;

          return (
            <section
              key={phase.phase}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => togglePhase(phase.phase)}
                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-slate-50 transition-colors text-left"
              >
                <div
                  className="h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${phase.color}22`, border: `1px solid ${phase.color}55` }}
                >
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4" style={{ color: phase.color }} />
                  ) : (
                    <ChevronRight className="h-4 w-4" style={{ color: phase.color }} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                      Fase {phase.phase}
                    </span>
                    {!phaseUnlocked && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-500">
                        <Lock className="h-2.5 w-2.5" /> No desbloqueada
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900" style={{ fontFamily: "Syne, sans-serif" }}>
                    {phase.name}
                  </h2>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-mono text-slate-500">{completed}/{total}</div>
                  <div className="text-[10px] text-slate-400">completado</div>
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 space-y-5 border-t border-slate-100 pt-4">
                  {visiblePaths.map((path) => {
                    const pathColor = PATH_COLORS[path.id as PathId] ?? "#666";
                    const items = [...path.nodeIds, path.bossId]
                      .map((id) => NODE_MAP[id])
                      .filter(Boolean);
                    const pathCompleted = items.filter((n) => nodeStatuses[n.id] === "completed").length;
                    const pathPct = items.length > 0 ? (pathCompleted / items.length) * 100 : 0;

                    return (
                      <div key={path.id}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: pathColor }} />
                            <h3 className="text-sm font-bold text-slate-800" style={{ letterSpacing: 0.4 }}>
                              {path.name.toUpperCase()}
                            </h3>
                          </div>
                          <span className="text-[11px] font-mono text-slate-500">
                            {pathCompleted}/{items.length}
                          </span>
                        </div>
                        <div className="h-1 rounded-full bg-slate-100 overflow-hidden mb-3">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${pathPct}%`, background: pathColor }}
                          />
                        </div>

                        <ul className="space-y-2">
                          {items.map((node, idx) => {
                            const status = nodeStatuses[node.id] ?? "locked";
                            const Icon = iconForNode(node);
                            const isBoss = node.type === "boss";
                            const isLocked = status === "locked";

                            return (
                              <li key={node.id}>
                                <button
                                  onClick={() => (isBoss ? onEngageBoss(node) : onNodeClick(node))}
                                  className={`w-full flex items-center gap-3 text-left rounded-lg border transition-all ${
                                    isBoss
                                      ? "border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 hover:border-amber-400 hover:shadow-md"
                                      : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                                  } px-3 py-2.5 ${isLocked ? "opacity-60" : ""}`}
                                >
                                  {/* Step number */}
                                  <span
                                    className="flex-shrink-0 h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-bold"
                                    style={{
                                      background:
                                        status === "completed"
                                          ? pathColor
                                          : status === "available"
                                          ? `${pathColor}22`
                                          : "#e2e8f0",
                                      color:
                                        status === "completed"
                                          ? "#fff"
                                          : status === "available"
                                          ? pathColor
                                          : "#94a3b8",
                                    }}
                                  >
                                    {status === "completed" ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                                  </span>

                                  {/* Icon */}
                                  <span
                                    className="flex-shrink-0 h-8 w-8 rounded-md flex items-center justify-center"
                                    style={{
                                      background: isBoss ? "#fef3c7" : "#f8fafc",
                                      border: `1px solid ${isBoss ? "#fcd34d" : "#e2e8f0"}`,
                                    }}
                                  >
                                    <Icon
                                      className="h-4 w-4"
                                      style={{ color: isBoss ? "#d97706" : pathColor }}
                                    />
                                  </span>

                                  {/* Title + meta */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-sm font-semibold text-slate-900 truncate">
                                        {node.title}
                                      </span>
                                      {isBoss && (
                                        <span className="text-[9px] px-1.5 py-0.5 rounded font-bold bg-amber-200 text-amber-800 tracking-widest">
                                          BOSS
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                      {node.description}
                                    </p>
                                  </div>

                                  {/* Right meta */}
                                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                    {statusBadge(status)}
                                    <span className="text-[10px] font-mono text-slate-400">
                                      +{node.xp} XP
                                    </span>
                                  </div>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}

        <div className="flex items-center gap-2 justify-center pt-4 pb-8 text-xs text-slate-400">
          <Trophy className="h-3.5 w-3.5" />
          Completa todos los nodos para dominar tu Career Tree.
        </div>
      </div>
    </div>
  );
};

export default ClassicTreeView;
