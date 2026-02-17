import { ComponentType, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Brain,
  Check,
  Coins,
  Cpu,
  Globe,
  Heart,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";

type NodeStatus = "locked" | "available" | "completed";
type NodeKind = "lesson" | "boss" | "capstone";

type BranchKey = "hunter" | "mindset" | "architect" | "connector" | "core";

type SkillNode = {
  id: string;
  title: string;
  videoNumber: number;
  description: string;
  hint: string;
  branch: BranchKey;
  kind: NodeKind;
  icon: ComponentType<{ className?: string }>;
  x: number;
  y: number;
  unlocks?: string[];
  status: NodeStatus;
};

type LinkPath = {
  from: string;
  to: string;
  branch: Exclude<BranchKey, "core">;
};

const BRANCH_STYLES: Record<Exclude<BranchKey, "core">, { name: string; glow: string; line: string; pill: string }> = {
  hunter: {
    name: "The Hunter (Market/Crypto)",
    glow: "#22d3ee",
    line: "from-cyan-400 to-cyan-200",
    pill: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
  },
  mindset: {
    name: "The Mindset (Psychology)",
    glow: "#a855f7",
    line: "from-violet-400 to-violet-200",
    pill: "bg-violet-500/20 text-violet-200 border-violet-400/40",
  },
  architect: {
    name: "The Architect (IT/Product)",
    glow: "#10b981",
    line: "from-emerald-400 to-emerald-200",
    pill: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
  },
  connector: {
    name: "The Connector (HR/Engagement)",
    glow: "#f59e0b",
    line: "from-amber-400 to-amber-200",
    pill: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  },
};

const createInitialNodes = (): SkillNode[] => [
  {
    id: "hunter-v1",
    title: "Hunter V1 · Radar de Mercado",
    videoNumber: 1,
    description: "Primer nodo del path Hunter desde el extremo izquierdo del mapa.",
    hint: "Aprenderás a leer ciclos macro, liquidez y contexto antes de operar.",
    branch: "hunter",
    kind: "lesson",
    icon: Globe,
    x: 140,
    y: 130,
    unlocks: ["hunter-v2"],
    status: "available",
  },
  {
    id: "hunter-v2",
    title: "Hunter V2 · Setup y Timing",
    videoNumber: 2,
    description: "Segundo nodo Hunter para ejecutar entradas con reglas claras.",
    hint: "Verás cómo elegir setup, invalidación y momento de entrada.",
    branch: "hunter",
    kind: "lesson",
    icon: Coins,
    x: 460,
    y: 220,
    unlocks: ["hunter-boss"],
    status: "locked",
  },
  {
    id: "hunter-boss",
    title: "Boss Test · Hunter",
    videoNumber: 3,
    description: "Boss del path Hunter para validar análisis y disciplina de ejecución.",
    hint: "Mini test de escenarios: identifica sesgo, entrada y gestión del riesgo.",
    branch: "hunter",
    kind: "boss",
    icon: Trophy,
    x: 760,
    y: 280,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "mindset-v1",
    title: "Mindset V1 · Autogestión",
    videoNumber: 1,
    description: "Inicio Mindset desde el extremo superior del árbol.",
    hint: "Construirás foco, hábitos y control emocional para estudiar mejor.",
    branch: "mindset",
    kind: "lesson",
    icon: Brain,
    x: 700,
    y: 70,
    unlocks: ["mindset-v2"],
    status: "available",
  },
  {
    id: "mindset-v2",
    title: "Mindset V2 · Resiliencia",
    videoNumber: 2,
    description: "Nodo intermedio Mindset para sostener rendimiento en el tiempo.",
    hint: "Incluye técnicas de recuperación rápida y revisión semanal.",
    branch: "mindset",
    kind: "lesson",
    icon: Heart,
    x: 860,
    y: 190,
    unlocks: ["mindset-boss"],
    status: "locked",
  },
  {
    id: "mindset-boss",
    title: "Boss Test · Mindset",
    videoNumber: 3,
    description: "Boss Mindset para evaluar toma de decisiones bajo presión.",
    hint: "Caso práctico: priorización, estrés y aprendizaje luego de errores.",
    branch: "mindset",
    kind: "boss",
    icon: ShieldCheck,
    x: 980,
    y: 290,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "architect-v1",
    title: "Architect V1 · Fundamentos de Producto",
    videoNumber: 1,
    description: "Inicio Architect desde el extremo superior derecho del mapa.",
    hint: "Definirás problema, usuario y valor antes de diseñar la solución.",
    branch: "architect",
    kind: "lesson",
    icon: Cpu,
    x: 1660,
    y: 120,
    unlocks: ["architect-v2"],
    status: "available",
  },
  {
    id: "architect-v2",
    title: "Architect V2 · Arquitectura por Capas",
    videoNumber: 2,
    description: "Nodo técnico para estructurar producto y tecnología.",
    hint: "Aprenderás a separar dominio, datos e interfaz para escalar.",
    branch: "architect",
    kind: "lesson",
    icon: Layers,
    x: 1380,
    y: 220,
    unlocks: ["architect-boss"],
    status: "locked",
  },
  {
    id: "architect-boss",
    title: "Boss Test · Architect",
    videoNumber: 3,
    description: "Boss Architect para validar diseño técnico + estrategia de producto.",
    hint: "Reto: justifica trade-offs técnicos según impacto de negocio.",
    branch: "architect",
    kind: "boss",
    icon: Target,
    x: 1140,
    y: 300,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "connector-v1",
    title: "Connector V1 · Comunicación de Alto Impacto",
    videoNumber: 1,
    description: "Inicio Connector desde el extremo inferior derecho.",
    hint: "Mejorarás claridad de mensajes y escucha activa con equipos.",
    branch: "connector",
    kind: "lesson",
    icon: MessageCircle,
    x: 1720,
    y: 560,
    unlocks: ["connector-v2"],
    status: "available",
  },
  {
    id: "connector-v2",
    title: "Connector V2 · Dinámicas de Equipo",
    videoNumber: 2,
    description: "Nodo intermedio para conectar talento, cultura y objetivos.",
    hint: "Practicarás rituales y feedback para mejorar colaboración.",
    branch: "connector",
    kind: "lesson",
    icon: Users,
    x: 1360,
    y: 470,
    unlocks: ["connector-boss"],
    status: "locked",
  },
  {
    id: "connector-boss",
    title: "Boss Test · Connector",
    videoNumber: 3,
    description: "Boss Connector para integrar liderazgo y engagement.",
    hint: "Simulación: alinear stakeholders con decisiones difíciles.",
    branch: "connector",
    kind: "boss",
    icon: Trophy,
    x: 1110,
    y: 360,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "ascension-core",
    title: "Ascensión · Ser Completo",
    videoNumber: 99,
    description: "Nodo central final. Se desbloquea cuando completas los bosses de cada path.",
    hint: "La meta: integrar mercado, mente, producto y conexión humana.",
    branch: "core",
    kind: "capstone",
    icon: Sparkles,
    x: 940,
    y: 330,
    status: "locked",
  },
];

const LINKS: LinkPath[] = [
  { from: "hunter-v1", to: "hunter-v2", branch: "hunter" },
  { from: "hunter-v2", to: "hunter-boss", branch: "hunter" },
  { from: "hunter-boss", to: "ascension-core", branch: "hunter" },
  { from: "mindset-v1", to: "mindset-v2", branch: "mindset" },
  { from: "mindset-v2", to: "mindset-boss", branch: "mindset" },
  { from: "mindset-boss", to: "ascension-core", branch: "mindset" },
  { from: "architect-v1", to: "architect-v2", branch: "architect" },
  { from: "architect-v2", to: "architect-boss", branch: "architect" },
  { from: "architect-boss", to: "ascension-core", branch: "architect" },
  { from: "connector-v1", to: "connector-v2", branch: "connector" },
  { from: "connector-v2", to: "connector-boss", branch: "connector" },
  { from: "connector-boss", to: "ascension-core", branch: "connector" },
];

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(createInitialNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("hunter-v1");
  const [selectedPath, setSelectedPath] = useState<Exclude<BranchKey, "core"> | null>("hunter");

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

  const predecessorMap = useMemo(() => {
    const map = new Map<string, string[]>();
    LINKS.forEach((l) => {
      const current = map.get(l.to) ?? [];
      map.set(l.to, [...current, l.from]);
    });
    return map;
  }, []);

  const completeNode = (nodeId: string) => {
    setNodes((prev) => {
      const node = prev.find((n) => n.id === nodeId);
      if (!node || node.status === "locked" || node.status === "completed") return prev;

      const unlocked = new Set(node.unlocks ?? []);

      const next = prev.map((n) => {
        if (n.id === nodeId) return { ...n, status: "completed" as NodeStatus };
        if (unlocked.has(n.id) && n.status === "locked") return { ...n, status: "available" as NodeStatus };
        return n;
      });

      const branchBosses = ["hunter-boss", "mindset-boss", "architect-boss", "connector-boss"];
      const allBossesCompleted = branchBosses.every((bossId) => {
        const boss = next.find((n) => n.id === bossId);
        return boss?.status === "completed";
      });

      return next.map((n) => {
        if (n.id !== "ascension-core") return n;
        if (allBossesCompleted && n.status === "locked") {
          return { ...n, status: "available" as NodeStatus };
        }
        return n;
      });
    });
  };

  const handleNodeClick = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;
    setSelectedNodeId(nodeId);
    if (node.branch !== "core") {
      setSelectedPath(node.branch);
    }
  };

  const prerequisites = (predecessorMap.get(selectedNode.id) ?? []).map((id) => nodes.find((n) => n.id === id)).filter(Boolean) as SkillNode[];
  const nextNodes = (selectedNode.unlocks ?? []).map((id) => nodes.find((n) => n.id === id)).filter(Boolean) as SkillNode[];

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const activePath = selectedPath ?? (selectedNode.branch !== "core" ? selectedNode.branch : null);

  const selectedNodePath = selectedNode.branch === "core" ? activePath : selectedNode.branch;
  const pathProgress = selectedNodePath
    ? (() => {
        const pathNodes = nodes.filter((node) => node.branch === selectedNodePath);
        const completed = pathNodes.filter((node) => node.status === "completed").length;
        const total = pathNodes.length || 1;
        return {
          completed,
          total,
          percentage: Math.round((completed / total) * 100),
        };
      })()
    : null;

  const renderNodeClasses = (node: SkillNode) => {
    if (node.status === "locked") {
      return "border-slate-700 bg-slate-900/70 text-slate-500";
    }

    if (node.status === "completed") {
      return "text-white border-transparent";
    }

    if (node.branch === "core") {
      return "border-sky-400/80 text-sky-300 animate-pulse";
    }

    return "text-white animate-pulse";
  };

  const nodeBackground = (node: SkillNode) => {
    if (node.status !== "completed") return "bg-slate-900";
    if (node.branch === "core") return "bg-sky-500";

    const colorByBranch: Record<Exclude<BranchKey, "core">, string> = {
      hunter: "bg-cyan-500",
      mindset: "bg-violet-500",
      architect: "bg-emerald-500",
      connector: "bg-amber-500",
    };

    return colorByBranch[node.branch];
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white">
      <Navbar />

      <div className="flex-1 border-t border-slate-800">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-3">Skill Tree · Academia</h1>
            <p className="text-slate-300 max-w-3xl">
              Cada path inicia desde un extremo diferente y converge al centro. Puedes seleccionar cualquier nodo para ver sus hints, incluso si está bloqueado.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">
            <div className="rounded-xl border border-slate-800 bg-[#111] overflow-x-auto">
              <div className="min-w-[1860px] p-6">
                <div className="relative h-[700px]">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1860 700" fill="none">
                    {LINKS.map((link) => {
                      const from = nodeMap[link.from];
                      const to = nodeMap[link.to];
                      if (!from || !to) return null;

                      const isUnlocked = to.status !== "locked";
                      const isSelectedPath = activePath === link.branch;
                      const gradientId = `line-${link.from}-${link.to}`;

                      return (
                        <g key={gradientId}>
                          <defs>
                            <linearGradient id={gradientId} x1={from.x} y1={from.y} x2={to.x} y2={to.y} gradientUnits="userSpaceOnUse">
                              <stop stopColor={isUnlocked ? BRANCH_STYLES[link.branch].glow : "#334155"} />
                              <stop offset="1" stopColor={isUnlocked ? "#e2e8f0" : "#334155"} />
                            </linearGradient>
                          </defs>
                          <path
                            d={`M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 - 55}, ${to.x} ${to.y}`}
                            stroke={`url(#${gradientId})`}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                            opacity={
                              activePath
                                ? isSelectedPath
                                  ? 1
                                  : 0.15
                                : isUnlocked
                                  ? 0.95
                                  : 0.5
                            }
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {nodes.map((node) => {
                    const Icon = node.icon;
                    const isSelected = selectedNodeId === node.id;
                    const branchGlow = node.branch === "core" ? "#38bdf8" : BRANCH_STYLES[node.branch].glow;

                    const isInSelectedPath = node.branch !== "core" && activePath === node.branch;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleNodeClick(node.id)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${nodeBackground(node)} ${renderNodeClasses(node)} cursor-pointer hover:scale-105 ${isSelected ? "ring-2 ring-white/70" : ""} ${activePath && !isInSelectedPath && node.branch !== "core" ? "opacity-35" : "opacity-100"}`}
                        style={{
                          left: node.x,
                          top: node.y,
                          borderColor: node.status === "available" && node.branch !== "core" ? branchGlow : undefined,
                          boxShadow: node.status === "completed" ? `0 0 20px ${branchGlow}` : undefined,
                        }}
                        title={`Video ${node.videoNumber}: ${node.title}`}
                      >
                        {node.status === "completed" ? (
                          <Check className="h-4 w-4" />
                        ) : node.status === "locked" ? (
                          <Lock className="h-4 w-4 opacity-40" />
                        ) : (
                          <Icon className="h-4 w-4" />
                        )}
                        {node.kind === "boss" && (
                          <span className="absolute -top-2 -right-2 rounded-full bg-rose-500 text-[10px] px-1 py-0.5 leading-none">TEST</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <Card className="bg-[#111] border-slate-800 text-white h-fit">
              <CardHeader>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(BRANCH_STYLES).map(([key, branch]) => {
                    const selected = selectedPath === key;
                    return (
                      <button
                        key={branch.name}
                        type="button"
                        onClick={() => setSelectedPath(selected ? null : (key as Exclude<BranchKey, "core">))}
                        className={`text-xs border px-2 py-1 rounded-full transition-all ${branch.pill} ${selected ? "ring-2 ring-white/70" : "opacity-80 hover:opacity-100"}`}
                      >
                        {branch.name}
                      </button>
                    );
                  })}
                </div>
                <CardTitle className="mt-3 text-xl">Video {selectedNode.videoNumber}: {selectedNode.title}</CardTitle>
                <CardDescription className="text-slate-300">{selectedNode.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-slate-300">
                  Estado actual: <span className="font-semibold capitalize">{selectedNode.status}</span>
                </div>

                <div className="rounded-lg border border-slate-700 p-3 text-sm text-slate-200">
                  <p className="font-semibold mb-1">Hint de contenido</p>
                  <p>{selectedNode.hint}</p>
                </div>

                {pathProgress && (
                  <div className="rounded-lg border border-slate-700 p-3 text-sm text-slate-200 space-y-2">
                    <p className="font-semibold">Progreso del path seleccionado</p>
                    <p>
                      {BRANCH_STYLES[selectedNodePath as Exclude<BranchKey, "core">].name}: {pathProgress.percentage}% ({pathProgress.completed}/{pathProgress.total})
                    </p>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${pathProgress.percentage}%`,
                          backgroundColor: BRANCH_STYLES[selectedNodePath as Exclude<BranchKey, "core">].glow,
                        }}
                      />
                    </div>
                  </div>
                )}

                {selectedNode.status === "locked" && (
                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-200">
                    Puedes inspeccionar este nodo, pero no completarlo hasta terminar el nodo previo.
                  </div>
                )}

                {selectedNode.status !== "locked" ? (
                  <Button onClick={() => completeNode(selectedNode.id)} disabled={selectedNode.status === "completed"} className="w-full">
                    {selectedNode.status === "completed" ? "Completado" : "Marcar como completado"}
                  </Button>
                ) : (
                  <Button disabled className="w-full" variant="outline">
                    Nodo bloqueado
                  </Button>
                )}

                <div className="rounded-lg border border-slate-700 p-3 text-sm text-slate-300 space-y-2">
                  <p className="font-semibold">Nodos previos requeridos</p>
                  {prerequisites.length > 0 ? (
                    <ul className="list-disc pl-4 space-y-1">
                      {prerequisites.map((node) => (
                        <li key={node.id}>
                          Video {node.videoNumber}: {node.title} ({node.status})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>Este nodo no requiere prerequisitos.</p>
                  )}
                </div>

                <div className="rounded-lg border border-slate-700 p-3 text-sm text-slate-300 space-y-2">
                  <p className="font-semibold">Siguientes nodos</p>
                  {nextNodes.length > 0 ? (
                    <ul className="list-disc pl-4 space-y-1">
                      {nextNodes.map((node) => (
                        <li key={node.id}>
                          Video {node.videoNumber}: {node.title} ({node.status})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>Este nodo no desbloquea nodos adicionales.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default StudyCatalog;
