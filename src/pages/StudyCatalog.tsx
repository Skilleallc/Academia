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
  PlayCircle,
  Users,
} from "lucide-react";

type NodeStatus = "locked" | "available" | "completed";

type BranchKey = "hunter" | "mindset" | "architect" | "connector" | "core";

type SkillNode = {
  id: string;
  title: string;
  videoNumber: number;
  description: string;
  branch: BranchKey;
  icon: ComponentType<{ className?: string }>;
  x: number;
  y: number;
  unlocks?: string[];
  status: NodeStatus;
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
    id: "video-1",
    title: "Bienvenida",
    videoNumber: 1,
    description: "Nodo central de inicio. Completa este video para desbloquear las cuatro rutas principales.",
    branch: "core",
    icon: PlayCircle,
    x: 620,
    y: 210,
    unlocks: ["video-2", "video-3", "video-4", "video-5"],
    status: "available",
  },
  {
    id: "video-2",
    title: "Market Signals",
    videoNumber: 2,
    description: "Introducción al análisis de tendencias de mercado y lectura de señales de entrada.",
    branch: "hunter",
    icon: Globe,
    x: 280,
    y: 90,
    unlocks: ["video-6"],
    status: "locked",
  },
  {
    id: "video-3",
    title: "Crypto Fundamentals",
    videoNumber: 3,
    description: "Bases para comprender activos digitales, ciclos y gestión de riesgo en crypto.",
    branch: "hunter",
    icon: Coins,
    x: 280,
    y: 320,
    status: "locked",
  },
  {
    id: "video-4",
    title: "Psychology for Growth",
    videoNumber: 4,
    description: "Herramientas mentales para consistencia, foco y toma de decisiones bajo presión.",
    branch: "mindset",
    icon: Brain,
    x: 510,
    y: 70,
    unlocks: ["video-7"],
    status: "locked",
  },
  {
    id: "video-5",
    title: "High-performance Habits",
    videoNumber: 5,
    description: "Diseño de hábitos para sostener rendimiento y energía en etapas de alto crecimiento.",
    branch: "mindset",
    icon: Heart,
    x: 760,
    y: 70,
    status: "locked",
  },
  {
    id: "video-6",
    title: "Product Systems",
    videoNumber: 6,
    description: "Arquitectura de producto, procesos técnicos y decisiones de escalabilidad.",
    branch: "architect",
    icon: Cpu,
    x: 980,
    y: 130,
    status: "locked",
  },
  {
    id: "video-7",
    title: "People Engagement",
    videoNumber: 7,
    description: "Diseño de experiencias de equipo, cultura y comunicación para alto engagement.",
    branch: "connector",
    icon: MessageCircle,
    x: 980,
    y: 300,
    status: "locked",
  },
  {
    id: "bonus-connector",
    title: "Talent Collaboration",
    videoNumber: 8,
    description: "Frameworks para alinear HR con producto y negocio mediante colaboración cross-team.",
    branch: "connector",
    icon: Users,
    x: 760,
    y: 340,
    status: "locked",
  },
  {
    id: "bonus-architect",
    title: "Layered Roadmaps",
    videoNumber: 9,
    description: "Priorización de roadmap por capas: técnico, negocio y experiencia del usuario.",
    branch: "architect",
    icon: Layers,
    x: 510,
    y: 340,
    status: "locked",
  },
];

const LINKS = [
  { from: "video-1", to: "video-2", branch: "hunter" as const },
  { from: "video-1", to: "video-3", branch: "hunter" as const },
  { from: "video-1", to: "video-4", branch: "mindset" as const },
  { from: "video-1", to: "video-5", branch: "mindset" as const },
  { from: "video-2", to: "video-6", branch: "architect" as const },
  { from: "video-4", to: "video-7", branch: "connector" as const },
  { from: "video-7", to: "bonus-connector", branch: "connector" as const },
  { from: "video-6", to: "bonus-architect", branch: "architect" as const },
];

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(createInitialNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("video-1");

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

  const completeNode = (nodeId: string) => {
    setNodes((prev) => {
      const node = prev.find((n) => n.id === nodeId);
      if (!node || node.status === "locked") return prev;

      const unlocked = new Set(node.unlocks ?? []);
      if (nodeId === "video-7") unlocked.add("bonus-connector");
      if (nodeId === "video-6") unlocked.add("bonus-architect");

      return prev.map((n) => {
        if (n.id === nodeId) return { ...n, status: "completed" };
        if (unlocked.has(n.id) && n.status === "locked") return { ...n, status: "available" };
        return n;
      });
    });
  };

  const handleNodeClick = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node || node.status === "locked") return;
    setSelectedNodeId(nodeId);
  };

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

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
              Completa el nodo central para desbloquear las ramas. Al hacer click en nodos disponibles verás el detalle de videos y podrás marcar progreso.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
            <div className="rounded-xl border border-slate-800 bg-[#111] overflow-x-auto">
              <div className="min-w-[1240px] p-6">
                <div className="relative h-[430px]">
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1240 430" fill="none">
                    {LINKS.map((link) => {
                      const from = nodeMap[link.from];
                      const to = nodeMap[link.to];
                      if (!from || !to) return null;

                      const isActive = to.status !== "locked";
                      const gradientId = `line-${link.from}-${link.to}`;

                      return (
                        <g key={gradientId}>
                          <defs>
                            <linearGradient id={gradientId} x1={from.x} y1={from.y} x2={to.x} y2={to.y} gradientUnits="userSpaceOnUse">
                              <stop stopColor={isActive ? BRANCH_STYLES[link.branch].glow : "#334155"} />
                              <stop offset="1" stopColor={isActive ? "#e2e8f0" : "#334155"} />
                            </linearGradient>
                          </defs>
                          <line
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke={`url(#${gradientId})`}
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {nodes.map((node) => {
                    const Icon = node.icon;
                    const isSelected = selectedNodeId === node.id;
                    const branchGlow = node.branch === "core" ? "#38bdf8" : BRANCH_STYLES[node.branch].glow;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleNodeClick(node.id)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${nodeBackground(node)} ${renderNodeClasses(node)} ${node.status === "locked" ? "cursor-not-allowed" : "cursor-pointer hover:scale-105"} ${isSelected ? "ring-2 ring-white/70" : ""}`}
                        style={{
                          left: node.x,
                          top: node.y,
                          borderColor: node.status === "available" && node.branch !== "core" ? branchGlow : undefined,
                          boxShadow: node.status === "completed" ? `0 0 20px ${branchGlow}` : undefined,
                        }}
                        title={`Video ${node.videoNumber}: ${node.title}`}
                      >
                        {node.status === "completed" ? (
                          <Check className="h-6 w-6" />
                        ) : node.status === "locked" ? (
                          <Lock className="h-5 w-5 opacity-40" />
                        ) : (
                          <Icon className="h-6 w-6" />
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
                  {Object.values(BRANCH_STYLES).map((branch) => (
                    <span key={branch.name} className={`text-xs border px-2 py-1 rounded-full ${branch.pill}`}>
                      {branch.name}
                    </span>
                  ))}
                </div>
                <CardTitle className="mt-3 text-xl">Video {selectedNode.videoNumber}: {selectedNode.title}</CardTitle>
                <CardDescription className="text-slate-300">{selectedNode.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-sm text-slate-300">
                  Estado actual: <span className="font-semibold capitalize">{selectedNode.status}</span>
                </div>

                {selectedNode.status !== "locked" ? (
                  <Button onClick={() => completeNode(selectedNode.id)} disabled={selectedNode.status === "completed"} className="w-full">
                    {selectedNode.status === "completed" ? "Completado" : "Marcar como completado"}
                  </Button>
                ) : (
                  <Button disabled className="w-full" variant="outline">
                    Nodo bloqueado
                  </Button>
                )}

                <div className="rounded-lg border border-slate-700 p-3 text-sm text-slate-300">
                  <p className="font-semibold mb-2">Regla de desbloqueo (hardcoded)</p>
                  <ul className="space-y-1 list-disc pl-4">
                    <li>Video 1 inicia desbloqueado.</li>
                    <li>Completar Video 1 habilita Videos 2, 3, 4 y 5.</li>
                    <li>Completar Video 2 habilita Video 6.</li>
                    <li>Completar Video 4 habilita Video 7.</li>
                  </ul>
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
