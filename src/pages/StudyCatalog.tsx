import { ComponentType, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Brain,
  Check,
  Coins,
  Cpu,
  Crosshair,
  Globe,
  Heart,
  Layers,
  Lock,
  MessageCircle,
  Sparkles,
  Target,
  Trophy,
  Users,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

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

type BranchMeta = {
  name: string;
  subtitle: string;
  glow: string;
  text: string;
  icon: ComponentType<{ className?: string }>;
  objectives: string[];
  reward: string;
};

const BRANCH_STYLES: Record<Exclude<BranchKey, "core">, BranchMeta> = {
  hunter: {
    name: "Hunter",
    subtitle: "Market / Crypto",
    glow: "#fbbf24",
    text: "text-amber-400",
    icon: Crosshair,
    objectives: ["Volume Profile Analysis", "Liquidity Sweep Patterns", "Macro Imbalance Strategy"],
    reward: "Acceso al terminal pro y mentoría privada para ejecución de alto impacto.",
  },
  architect: {
    name: "Architect",
    subtitle: "IT / Product",
    glow: "#3b82f6",
    text: "text-blue-400",
    icon: Cpu,
    objectives: ["Product Discovery", "Arquitectura por capas", "Trade-offs técnicos"],
    reward: "Toolkit premium de arquitectura + revisión técnica con expertos.",
  },
  mindset: {
    name: "Sage",
    subtitle: "Psychology",
    glow: "#a855f7",
    text: "text-violet-400",
    icon: Brain,
    objectives: ["Autogestión cognitiva", "Resiliencia progresiva", "Rituales de enfoque"],
    reward: "Coaching personalizado de rendimiento mental por 4 semanas.",
  },
  connector: {
    name: "Nomad",
    subtitle: "HR / Engagement",
    glow: "#22c55e",
    text: "text-green-400",
    icon: MessageCircle,
    objectives: ["Comunicación estratégica", "Feedback loops", "Alineación de stakeholders"],
    reward: "Certificación en liderazgo colaborativo para equipos distribuidos.",
  },
};

const createInitialNodes = (): SkillNode[] => [
  {
    id: "hunter-v1",
    title: "Hunter V1 · Radar de Mercado",
    videoNumber: 1,
    description: "Primer nodo del path Hunter desde el extremo izquierdo del mapa.",
    hint: "Aprende a leer ciclos macro, liquidez y contexto antes de operar.",
    branch: "hunter",
    kind: "lesson",
    icon: Globe,
    x: 100,
    y: 170,
    unlocks: ["hunter-v2"],
    status: "available",
  },
  {
    id: "hunter-v2",
    title: "Hunter V2 · Setup y Timing",
    videoNumber: 2,
    description: "Segundo nodo Hunter para ejecutar entradas con reglas claras.",
    hint: "Elige setup, invalidación y timing según contexto.",
    branch: "hunter",
    kind: "lesson",
    icon: Coins,
    x: 230,
    y: 260,
    unlocks: ["hunter-boss"],
    status: "locked",
  },
  {
    id: "hunter-boss",
    title: "Boss Test · Hunter",
    videoNumber: 3,
    description: "Test Hunter para validar análisis y disciplina de ejecución.",
    hint: "Resuelve un caso real de entrada, gestión y salida.",
    branch: "hunter",
    kind: "boss",
    icon: Trophy,
    x: 330,
    y: 360,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "mindset-v1",
    title: "Mindset V1 · Autogestión",
    videoNumber: 1,
    description: "Inicio Mindset desde el extremo superior del árbol.",
    hint: "Construye foco y hábitos de alto rendimiento.",
    branch: "mindset",
    kind: "lesson",
    icon: Brain,
    x: 360,
    y: 80,
    unlocks: ["mindset-v2"],
    status: "available",
  },
  {
    id: "mindset-v2",
    title: "Mindset V2 · Resiliencia",
    videoNumber: 2,
    description: "Nodo intermedio para sostener rendimiento en el tiempo.",
    hint: "Incluye técnicas de recuperación y review semanal.",
    branch: "mindset",
    kind: "lesson",
    icon: Heart,
    x: 420,
    y: 190,
    unlocks: ["mindset-boss"],
    status: "locked",
  },
  {
    id: "mindset-boss",
    title: "Boss Test · Mindset",
    videoNumber: 3,
    description: "Test Mindset para evaluar decisiones bajo presión.",
    hint: "Caso práctico de gestión emocional y foco.",
    branch: "mindset",
    kind: "boss",
    icon: Target,
    x: 470,
    y: 300,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "architect-v1",
    title: "Architect V1 · Fundamentos de Producto",
    videoNumber: 1,
    description: "Inicio Architect desde el extremo superior derecho del mapa.",
    hint: "Define problema, usuario y valor antes de construir.",
    branch: "architect",
    kind: "lesson",
    icon: Cpu,
    x: 700,
    y: 90,
    unlocks: ["architect-v2"],
    status: "available",
  },
  {
    id: "architect-v2",
    title: "Architect V2 · Arquitectura por Capas",
    videoNumber: 2,
    description: "Nodo técnico para estructurar producto y tecnología.",
    hint: "Separa dominio, datos e interfaz para escalar.",
    branch: "architect",
    kind: "lesson",
    icon: Layers,
    x: 620,
    y: 205,
    unlocks: ["architect-boss"],
    status: "locked",
  },
  {
    id: "architect-boss",
    title: "Boss Test · Architect",
    videoNumber: 3,
    description: "Test Architect para validar estrategia + diseño técnico.",
    hint: "Justifica trade-offs según impacto de negocio.",
    branch: "architect",
    kind: "boss",
    icon: Trophy,
    x: 550,
    y: 310,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "connector-v1",
    title: "Connector V1 · Comunicación",
    videoNumber: 1,
    description: "Inicio Connector desde el extremo inferior derecho.",
    hint: "Mejora claridad y escucha activa con equipos.",
    branch: "connector",
    kind: "lesson",
    icon: MessageCircle,
    x: 720,
    y: 560,
    unlocks: ["connector-v2"],
    status: "available",
  },
  {
    id: "connector-v2",
    title: "Connector V2 · Dinámicas de Equipo",
    videoNumber: 2,
    description: "Nodo intermedio para alinear talento y objetivos.",
    hint: "Practica rituales y feedback para colaboración real.",
    branch: "connector",
    kind: "lesson",
    icon: Users,
    x: 620,
    y: 480,
    unlocks: ["connector-boss"],
    status: "locked",
  },
  {
    id: "connector-boss",
    title: "Boss Test · Connector",
    videoNumber: 3,
    description: "Test Connector para integrar liderazgo y engagement.",
    hint: "Simulación con stakeholders y toma de decisiones.",
    branch: "connector",
    kind: "boss",
    icon: Trophy,
    x: 540,
    y: 390,
    unlocks: ["ascension-core"],
    status: "locked",
  },
  {
    id: "ascension-core",
    title: "Ascensión · Ser Completo",
    videoNumber: 99,
    description: "Nodo central final, se desbloquea cuando completas los 4 boss tests.",
    hint: "Meta final: integrar mercado, mente, producto y conexión humana.",
    branch: "core",
    kind: "capstone",
    icon: Sparkles,
    x: 430,
    y: 430,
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
  const [selectedNodeId, setSelectedNodeId] = useState("hunter-v1");
  const [selectedPath, setSelectedPath] = useState<Exclude<BranchKey, "core">>("hunter");

  const predecessorMap = useMemo(() => {
    const map = new Map<string, string[]>();
    LINKS.forEach((l) => {
      map.set(l.to, [...(map.get(l.to) ?? []), l.from]);
    });
    return map;
  }, []);

  const nodeById = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const selectedNode = nodeById[selectedNodeId] ?? nodes[0];

  const activePath = selectedNode.branch === "core" ? selectedPath : selectedNode.branch;
  const activeBranch = BRANCH_STYLES[activePath as Exclude<BranchKey, "core">];

  const pathNodes = nodes.filter((n) => n.branch === activePath);
  const pathCompleted = pathNodes.filter((n) => n.status === "completed").length;
  const pathProgress = pathNodes.length ? Math.round((pathCompleted / pathNodes.length) * 100) : 0;

  const prerequisites = (predecessorMap.get(selectedNode.id) ?? []).map((id) => nodeById[id]).filter(Boolean);
  const nextNodes = (selectedNode.unlocks ?? []).map((id) => nodeById[id]).filter(Boolean);

  const completeNode = (nodeId: string) => {
    setNodes((prev) => {
      const node = prev.find((n) => n.id === nodeId);
      if (!node || node.status !== "available") return prev;

      const unlocked = new Set(node.unlocks ?? []);
      const next = prev.map((n) => {
        if (n.id === nodeId) return { ...n, status: "completed" as NodeStatus };
        if (unlocked.has(n.id) && n.status === "locked") return { ...n, status: "available" as NodeStatus };
        return n;
      });

      const bossIds = ["hunter-boss", "mindset-boss", "architect-boss", "connector-boss"];
      const allBossesComplete = bossIds.every((id) => next.find((n) => n.id === id)?.status === "completed");

      return next.map((n) => {
        if (n.id !== "ascension-core") return n;
        if (allBossesComplete && n.status === "locked") return { ...n, status: "available" as NodeStatus };
        return n;
      });
    });
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#070708] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 min-h-[calc(100vh-220px)]">
          <section className="lg:col-span-5 flex flex-col gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight">Evolution Map</h1>
              <p className="text-xs tracking-[0.16em] text-slate-500 mt-1">MACRO ARCHITECTURE • WORLD VIEW</p>
            </div>

            <div className="flex-1 rounded-[2rem] border border-white/5 bg-[#0a0a0c] relative overflow-x-auto overflow-y-hidden">
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                <button className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <ZoomOut className="h-4 w-4" />
                </button>
              </div>

              <div className="min-w-[820px] h-[620px] relative">
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)", backgroundSize: "40px 40px" }} />

                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 820 620" fill="none">
                  {LINKS.map((link) => {
                    const from = nodeById[link.from];
                    const to = nodeById[link.to];
                    if (!from || !to) return null;

                    const enabled = to.status !== "locked";
                    const highlighted = activePath === link.branch;
                    const gradientId = `line-${link.from}-${link.to}`;

                    return (
                      <g key={gradientId}>
                        <defs>
                          <linearGradient id={gradientId} x1={from.x} y1={from.y} x2={to.x} y2={to.y} gradientUnits="userSpaceOnUse">
                            <stop stopColor={enabled ? BRANCH_STYLES[link.branch].glow : "#2a2f3a"} />
                            <stop offset="1" stopColor={enabled ? "#fde68a" : "#2a2f3a"} />
                          </linearGradient>
                        </defs>
                        <path
                          d={`M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 - 32}, ${to.x} ${to.y}`}
                          stroke={`url(#${gradientId})`}
                          strokeWidth={highlighted ? 2.3 : 1.6}
                          strokeLinecap="round"
                          fill="none"
                          opacity={activePath ? (highlighted ? 1 : 0.12) : enabled ? 0.85 : 0.35}
                        />
                      </g>
                    );
                  })}
                </svg>

                {nodes.map((node) => {
                  const Icon = node.icon;
                  const isSelected = selectedNode.id === node.id;
                  const isFaded = node.branch !== "core" && node.branch !== activePath;
                  const glow = node.branch === "core" ? "#ffffff" : BRANCH_STYLES[node.branch].glow;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        if (node.branch !== "core") {
                          setSelectedPath(node.branch);
                        }
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 flex items-center justify-center ${isSelected ? "ring-2 ring-white/70" : ""} ${isFaded ? "opacity-30" : "opacity-100"}`}
                      style={{
                        left: node.x,
                        top: node.y,
                        width: node.kind === "boss" ? 26 : 18,
                        height: node.kind === "boss" ? 26 : 18,
                        borderColor: node.status === "locked" ? "rgba(255,255,255,0.3)" : glow,
                        background: node.status === "completed" ? glow : node.status === "locked" ? "rgba(15,23,42,0.8)" : "rgba(255,255,255,0.06)",
                        boxShadow: node.status === "completed" ? `0 0 18px ${glow}` : node.status === "available" ? `0 0 12px ${glow}` : "none",
                      }}
                      title={`Video ${node.videoNumber}: ${node.title}`}
                    >
                      {node.status === "locked" ? <Lock className="h-2.5 w-2.5 text-white/60" /> : <Icon className="h-2.5 w-2.5 text-black/90" />}
                      {node.kind === "boss" && <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[8px] px-1 py-0.5 rounded bg-rose-500 text-white font-bold">TEST</span>}
                      {node.status === "completed" && <Check className="absolute -bottom-2 -right-2 h-3 w-3 rounded-full bg-black text-emerald-300 p-0.5" />}
                    </button>
                  );
                })}
              </div>

              <div className="absolute bottom-4 right-4 px-4 py-2 rounded-xl border border-white/10 bg-black/40 text-[10px] uppercase tracking-widest text-slate-400 flex gap-3">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: activeBranch.glow }} />current</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-white/20" />available</span>
              </div>
            </div>
          </section>

          <section className="lg:col-span-7 rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex flex-col">
            <div className="p-6 lg:p-8 border-b border-white/5">
              <p className="text-[11px] font-black tracking-[0.2em] text-slate-500 mb-5">CHOOSE YOUR PATH</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(Object.keys(BRANCH_STYLES) as Array<Exclude<BranchKey, "core">>).map((key) => {
                  const branch = BRANCH_STYLES[key];
                  const Icon = branch.icon;
                  const active = selectedPath === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedPath(key)}
                      className={`rounded-3xl border p-4 text-left transition-all ${active ? "bg-white/10" : "bg-white/5 border-white/5"}`}
                      style={{ borderColor: active ? branch.glow : undefined }}
                    >
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${branch.glow}22` }}>
                        <Icon className="h-5 w-5" style={{ color: branch.glow }} />
                      </div>
                      <p className="text-xs font-black uppercase tracking-wider">{branch.name}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{branch.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 lg:p-8 grid grid-cols-1 xl:grid-cols-[1fr_220px] gap-6 flex-1 overflow-y-auto">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full bg-amber-400 text-black font-bold">Elite Tier</span>
                  <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border border-white/10 text-slate-400">Tactical Mastery</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  Master {" "}
                  <span className={activeBranch.text}>{activeBranch.name}</span>
                </h2>
                <p className="mt-4 text-slate-300 max-w-2xl">{selectedNode.description}</p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Hint</p>
                  <p className="text-sm text-slate-200">{selectedNode.hint}</p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mb-3">Current Objectives</p>
                    <ul className="space-y-3">
                      {activeBranch.objectives.map((item, index) => (
                        <li key={item} className="flex items-center gap-3 text-sm">
                          <span
                            className="h-5 w-5 rounded-full border flex items-center justify-center"
                            style={{ borderColor: `${activeBranch.glow}88`, backgroundColor: index < pathCompleted ? activeBranch.glow : "transparent" }}
                          >
                            {index < pathCompleted ? <Check className="h-3 w-3 text-black" /> : <span className="h-2 w-2 rounded-full" style={{ backgroundColor: activeBranch.glow }} />}
                          </span>
                          <span className={index === pathCompleted ? "text-white font-semibold" : "text-slate-300"}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-3xl border p-4" style={{ borderColor: `${activeBranch.glow}33`, backgroundColor: `${activeBranch.glow}08` }}>
                    <p className="text-[11px] uppercase tracking-widest mb-2" style={{ color: activeBranch.glow }}>Ultimate Path Reward</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{activeBranch.reward}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 p-4 text-sm">
                    <p className="font-semibold mb-2">Nodos previos</p>
                    {prerequisites.length > 0 ? (
                      <ul className="list-disc pl-4 space-y-1 text-slate-300">
                        {prerequisites.map((node) => (
                          <li key={node.id}>{node.title} ({node.status})</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-400">Sin prerequisitos.</p>
                    )}
                  </div>
                  <div className="rounded-xl border border-white/10 p-4 text-sm">
                    <p className="font-semibold mb-2">Siguientes nodos</p>
                    {nextNodes.length > 0 ? (
                      <ul className="list-disc pl-4 space-y-1 text-slate-300">
                        {nextNodes.map((node) => (
                          <li key={node.id}>{node.title} ({node.status})</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-400">Sin nodos posteriores.</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 h-fit">
                <div className="relative w-28 h-28 mx-auto">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="10" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke={activeBranch.glow}
                      strokeLinecap="round"
                      strokeWidth="10"
                      strokeDasharray={`${(pathProgress / 100) * 264} 264`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-2xl font-black">{pathProgress}%</div>
                </div>
                <p className="text-center text-[11px] uppercase tracking-widest text-slate-400 mt-3">Path Mastery</p>
                <p className="text-xs text-slate-400 mt-3 text-center">Video {selectedNode.videoNumber}: {selectedNode.title}</p>

                <Button
                  className="w-full mt-5"
                  style={{ backgroundColor: activeBranch.glow, color: "black" }}
                  onClick={() => completeNode(selectedNode.id)}
                  disabled={selectedNode.status !== "available"}
                >
                  {selectedNode.status === "completed" ? "Completado" : selectedNode.status === "locked" ? "Bloqueado" : "Marcar completado"}
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StudyCatalog;
