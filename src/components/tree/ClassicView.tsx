import React from "react";
import { CheckCircle2, Lock, Circle, Swords } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  ALL_PATHS, NODE_MAP, PATH_COLORS, NodeStatus, TreeNode,
} from "@/data/careerTreeData";

interface ClassicViewProps {
  nodeStatuses: Record<string, NodeStatus>;
  unlockedPhases: Set<number>;
  onNodeClick: (node: TreeNode) => void;
}

const ClassicView: React.FC<ClassicViewProps> = ({ nodeStatuses, unlockedPhases, onNodeClick }) => {
  // Mostrar paths de Fase 1 (los 4 core) + Fase 0 + Fase 2 si desbloqueada
  const visiblePaths = ALL_PATHS.filter((p) => unlockedPhases.has(p.phase) || p.phase === 0 || p.phase === 1);

  // Group by phase
  const phaseGroups = visiblePaths.reduce<Record<number, typeof visiblePaths>>((acc, p) => {
    (acc[p.phase] = acc[p.phase] || []).push(p);
    return acc;
  }, {});

  const phaseTitles: Record<number, { title: string; subtitle: string }> = {
    0: { title: "Fase 0: Awakening", subtitle: "Descubre tu arquetipo profesional" },
    1: { title: "Fase 1: Foundation", subtitle: "Domina los 4 paths fundamentales" },
    2: { title: "Fase 2: Specialization", subtitle: "Elige tu clase y profundiza" },
    3: { title: "Fase 3: Guild", subtitle: "Colaboración y mentoría" },
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {Object.keys(phaseGroups)
          .map(Number)
          .sort((a, b) => a - b)
          .map((phase) => (
            <section key={phase} className="mb-10">
              <header className="mb-4">
                <h2
                  className="text-2xl font-bold text-slate-900"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {phaseTitles[phase]?.title ?? `Fase ${phase}`}
                </h2>
                <p className="text-sm text-slate-600">
                  {phaseTitles[phase]?.subtitle}
                </p>
              </header>

              <div className="space-y-5">
                {phaseGroups[phase].map((path) => {
                  const color = PATH_COLORS[path.id] || "#64748B";
                  const allIds = [...path.nodeIds, path.bossId];
                  const nodes = allIds
                    .map((id) => NODE_MAP[id])
                    .filter((n): n is TreeNode => !!n);
                  const completed = nodes.filter(
                    (n) => nodeStatuses[n.id] === "completed"
                  ).length;
                  const total = nodes.length;
                  const pct = total ? (completed / total) * 100 : 0;

                  return (
                    <div
                      key={path.id}
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
                    >
                      {/* Header */}
                      <div
                        className="px-5 py-4"
                        style={{
                          background: `linear-gradient(135deg, ${color}14, ${color}05)`,
                          borderBottom: `1px solid ${color}33`,
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ background: color }}
                            />
                            <h3
                              className="font-bold text-slate-900"
                              style={{ fontFamily: "Syne, sans-serif", letterSpacing: 0.5 }}
                            >
                              {path.name}
                            </h3>
                          </div>
                          <div className="text-xs font-mono text-slate-500">
                            {completed}/{total}
                          </div>
                        </div>
                        <Progress value={pct} className="h-1.5" />
                      </div>

                      {/* Nodes list */}
                      <ul className="divide-y divide-slate-100">
                        {nodes.map((node, idx) => {
                          const status = nodeStatuses[node.id] || "locked";
                          const isLocked = status === "locked";
                          const isCompleted = status === "completed";
                          const isBoss = node.type === "boss";

                          return (
                            <li key={node.id}>
                              <button
                                type="button"
                                onClick={() => onNodeClick(node)}
                                className={`w-full px-5 py-3 flex items-center gap-3 text-left transition-colors ${
                                  isLocked
                                    ? "opacity-60 hover:bg-slate-50"
                                    : "hover:bg-slate-50"
                                } ${isBoss ? "bg-amber-50/40" : ""}`}
                              >
                                {/* Status icon */}
                                <div className="flex-shrink-0">
                                  {isCompleted ? (
                                    <CheckCircle2
                                      className="h-5 w-5"
                                      style={{ color }}
                                    />
                                  ) : isLocked ? (
                                    <Lock className="h-5 w-5 text-slate-400" />
                                  ) : (
                                    <Circle
                                      className="h-5 w-5"
                                      style={{ color }}
                                    />
                                  )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span
                                      className={`text-sm ${
                                        isCompleted
                                          ? "text-slate-500 line-through"
                                          : "text-slate-900 font-medium"
                                      }`}
                                    >
                                      {idx + 1}. {node.title}
                                    </span>
                                    {isBoss && (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 tracking-wider">
                                        <Swords className="h-2.5 w-2.5" />
                                        BOSS
                                      </span>
                                    )}
                                  </div>
                                  {isLocked && (
                                    <p className="text-xs text-slate-400 mt-0.5">
                                      Completa los nodos anteriores para desbloquear
                                    </p>
                                  )}
                                </div>

                                {/* XP */}
                                {!isCompleted && !isLocked && node.xp > 0 && (
                                  <span
                                    className="flex-shrink-0 text-xs font-bold px-2 py-1 rounded"
                                    style={{
                                      background: `${color}1A`,
                                      color,
                                    }}
                                  >
                                    +{node.xp} XP
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
};

export default ClassicView;
