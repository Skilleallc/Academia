import { ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";
import {
  Brain,
  Coins,
  Cpu,
  Diamond,
  Globe,
  Heart,
  Layers,
  Lock,
  MessageCircle,
  PlayCircle,
  Skull,
  Target,
  Users,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

type NodeStatus = "locked" | "available" | "completed";
type NodeKind = "mission" | "boss";
type BranchKey = "hunter" | "mindset" | "architect" | "connector";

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
  contentType?: "video" | "lectura" | "prueba";
  contentUrl?: string;
};

type RadarScore = { tech: number; soft: number; strategy: number; execution: number };
type BossResult = RadarScore & { status: "pass" | "fail" };
type LinkPath = { from: string; to: string; branch: BranchKey };

const CENTER = { x: 460, y: 460 };
const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const STORAGE_KEY = "study-catalog-progress-v4";
const RADAR_KEY = "study-catalog-radar-v4";

const BRANCH_META: Record<
  BranchKey,
  { name: string; subtitle: string; summary: string; glow: string; icon: ComponentType<{ className?: string }> }
> = {
  hunter: {
    name: "The Hunter",
    subtitle: "Mercado & Web3",
    summary: "Legalidad, pagos internacionales y contratos.",
    glow: "#f59e0b",
    icon: Target,
  },
  mindset: {
    name: "The Mindset",
    subtitle: "Psicología & Coach",
    summary: "Autoconocimiento y resiliencia.",
    glow: "#a855f7",
    icon: Brain,
  },
  architect: {
    name: "The Architect",
    subtitle: "IT & Product",
    summary: "Agilidad y fundamentos técnicos.",
    glow: "#22d3ee",
    icon: Cpu,
  },
  connector: {
    name: "The Connector",
    subtitle: "HR & Engagement",
    summary: "Networking y cultura remota.",
    glow: "#10b981",
    icon: MessageCircle,
  },
};

const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [
    { x: 120, y: 460 },
    { x: 175, y: 452 },
    { x: 230, y: 446 },
    { x: 285, y: 438 },
    { x: 340, y: 445 },
    { x: 395, y: 452 },
    { x: 430, y: 460 },
  ],
  mindset: [
    { x: 460, y: 120 },
    { x: 460, y: 175 },
    { x: 460, y: 230 },
    { x: 460, y: 285 },
    { x: 460, y: 340 },
    { x: 460, y: 395 },
    { x: 460, y: 430 },
  ],
  architect: [
    { x: 800, y: 460 },
    { x: 745, y: 468 },
    { x: 690, y: 474 },
    { x: 635, y: 482 },
    { x: 580, y: 475 },
    { x: 525, y: 468 },
    { x: 490, y: 460 },
  ],
  connector: [
    { x: 460, y: 800 },
    { x: 460, y: 745 },
    { x: 460, y: 690 },
    { x: 460, y: 635 },
    { x: 460, y: 580 },
    { x: 460, y: 525 },
    { x: 460, y: 490 },
  ],
};

const NODE_META: Record<BranchKey, Array<{ title: string; hint: string; description: string; icon: ComponentType<{ className?: string }> }>> = {
  hunter: [
    { title: "V1 Contexto", hint: "Marco legal global.", description: "Punto de partida Hunter.", icon: Globe },
    { title: "V2 Contratos", hint: "Cláusulas esenciales.", description: "Contratos para servicios remotos.", icon: Layers },
    { title: "V3 Pagos", hint: "Cuentas y compliance.", description: "Pagos internacionales sin fricción.", icon: Coins },
    { title: "V4 Riesgo", hint: "Prevención de disputas.", description: "Mitiga riesgos legales.", icon: Heart },
    { title: "V5 Operación", hint: "Procesos estandarizados.", description: "Escala operaciones Web3.", icon: PlayCircle },
    { title: "V6 Caso", hint: "Resolución guiada.", description: "Caso real de cierre internacional.", icon: Target },
    { title: "Boss Hunter", hint: "Evaluación integral.", description: "Misión final de The Hunter.", icon: Skull },
  ],
  mindset: [
    { title: "V1 Autoconocimiento", hint: "Mapa de fortalezas.", description: "Punto de partida Mindset.", icon: Brain },
    { title: "V2 Hábitos", hint: "Rutinas sostenibles.", description: "Diseña sistema de alto rendimiento.", icon: Heart },
    { title: "V3 Foco", hint: "Deep work aplicado.", description: "Reducción de ruido mental.", icon: Layers },
    { title: "V4 Resiliencia", hint: "Respuesta al estrés.", description: "Recuperación y constancia.", icon: Target },
    { title: "V5 Coach", hint: "Preguntas poderosas.", description: "Auto-coaching en decisiones.", icon: Users },
    { title: "V6 Integración", hint: "Plan de continuidad.", description: "Integra método en tu semana.", icon: PlayCircle },
    { title: "Boss Mindset", hint: "Escenario presión.", description: "Misión final de The Mindset.", icon: Skull },
  ],
  architect: [
    { title: "V1 Producto", hint: "Problema y valor.", description: "Punto de partida Architect.", icon: Cpu },
    { title: "V2 Agilidad", hint: "Scrum/Kanban útil.", description: "Flujo y priorización.", icon: Layers },
    { title: "V3 Técnica", hint: "Fundamentos de stack.", description: "Arquitectura base robusta.", icon: PlayCircle },
    { title: "V4 Métricas", hint: "Producto orientado a datos.", description: "Mide impacto real.", icon: Coins },
    { title: "V5 Delivery", hint: "Entrega incremental.", description: "Calidad sin frenar velocidad.", icon: Heart },
    { title: "V6 Escala", hint: "De MVP a operación.", description: "Escalado técnico organizado.", icon: Target },
    { title: "Boss Architect", hint: "Reto técnico+negocio.", description: "Misión final de The Architect.", icon: Skull },
  ],
  connector: [
    { title: "V1 Networking", hint: "Conexiones clave.", description: "Punto de partida Connector.", icon: MessageCircle },
    { title: "V2 Marca", hint: "Propuesta profesional.", description: "Posicionamiento en comunidades.", icon: Users },
    { title: "V3 Cultura", hint: "Trabajo remoto saludable.", description: "Normas y rituales efectivos.", icon: Heart },
    { title: "V4 Comunicación", hint: "Asíncrona y clara.", description: "Colaboración entre zonas horarias.", icon: Layers },
    { title: "V5 Feedback", hint: "Ciclos de mejora.", description: "Feedback que acelera equipos.", icon: PlayCircle },
    { title: "V6 Liderazgo", hint: "Influencia sin autoridad.", description: "Construcción de confianza.", icon: Target },
    { title: "Boss Connector", hint: "Simulación de crisis.", description: "Misión final de The Connector.", icon: Skull },
  ],
};

const createNodes = (): SkillNode[] =>
  BRANCHES.flatMap((branch) =>
    PATH_COORDS[branch].map((point, index) => ({
      id: `${branch}-v${index + 1}`,
      title: NODE_META[branch][index].title,
      videoNumber: index + 1,
      description: NODE_META[branch][index].description,
      hint: NODE_META[branch][index].hint,
      branch,
      kind: index === 6 ? "boss" : "mission",
      icon: NODE_META[branch][index].icon,
      x: point.x,
      y: point.y,
      unlocks: index < 6 ? [`${branch}-v${index + 2}`] : undefined,
      status: index === 0 ? "available" : "locked",
      contentType: index % 3 === 0 ? "video" : index % 3 === 1 ? "lectura" : "prueba",
      contentUrl: index % 3 === 0 ? "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" : undefined,
    })),
  );

const STATUS_VALUES: NodeStatus[] = ["locked", "available", "completed"];

const hydrateStoredNodes = (stored: unknown): SkillNode[] => {
  const baseNodes = createNodes();
  if (!Array.isArray(stored)) return baseNodes;

  const statusById = new Map<string, NodeStatus>();
  for (const rawNode of stored) {
    if (!rawNode || typeof rawNode !== "object") continue;
    const candidate = rawNode as Partial<SkillNode>;
    if (!candidate.id || typeof candidate.id !== "string") continue;
    if (!candidate.status || !STATUS_VALUES.includes(candidate.status)) continue;
    statusById.set(candidate.id, candidate.status);
  }

  return baseNodes.map((node) => ({
    ...node,
    status: statusById.get(node.id) ?? node.status,
  }));
};

const LINKS: LinkPath[] = BRANCHES.flatMap((branch) =>
  PATH_COORDS[branch].slice(0, -1).map((_, idx) => ({ from: `${branch}-v${idx + 1}`, to: `${branch}-v${idx + 2}`, branch })),
);

const bezierPath = (from: { x: number; y: number }, to: { x: number; y: number }) => {
  const cx = (from.x + to.x) / 2;
  const cy = (from.y + to.y) / 2;
  const bend = from.x === to.x || from.y === to.y ? 0 : 16;
  return `M ${from.x} ${from.y} Q ${cx} ${cy - bend}, ${to.x} ${to.y}`;
};

const postProgressToAws = async (payload: unknown) => {
  const endpoint = import.meta.env.VITE_SKILLTREE_PROGRESS_ENDPOINT;
  if (!endpoint) {
    console.log("Modo Local: RDS no configurada", payload);
    return;
  }

  try {
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // fallback silencioso
  }
};

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createNodes();

    try {
      const parsed = JSON.parse(raw) as unknown;
      return hydrateStoredNodes(parsed);
    } catch {
      return createNodes();
    }
  });

  const [radarScore, setRadarScore] = useState<RadarScore>(() => {
    const raw = localStorage.getItem(RADAR_KEY);
    return raw ? JSON.parse(raw) : { tech: 12, soft: 9, strategy: 8, execution: 10 };
  });

  const [selectedNodeId, setSelectedNodeId] = useState("hunter-v1");
  const [selectedPath, setSelectedPath] = useState<BranchKey | null>(null);
  const [hasInteractedMap, setHasInteractedMap] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [bgShift, setBgShift] = useState({ x: 0, y: 0 });
  const [missionNode, setMissionNode] = useState<SkillNode | null>(null);
  const [bossNode, setBossNode] = useState<SkillNode | null>(null);
  const [missionResult, setMissionResult] = useState<BossResult | null>(null);
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
    postProgressToAws({ type: "skillTree", nodes });
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem(RADAR_KEY, JSON.stringify(radarScore));
    postProgressToAws({ type: "radar", radarScore });
  }, [radarScore]);

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const selectedNode = nodeMap[selectedNodeId] ?? nodes[0];
  const activeBranch = selectedPath ?? selectedNode.branch;
  const highlightedPath = hasInteractedMap ? activeBranch : null;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const pathNodes = nodes.filter((n) => n.branch === activeBranch).sort((a, b) => a.videoNumber - b.videoNumber);
  const completedCount = pathNodes.filter((n) => n.status === "completed").length;
  const nextAvailableNode = pathNodes.find((n) => n.status === "available") ?? null;
  const pathProgress = Math.round((completedCount / Math.max(pathNodes.length, 1)) * 100);

  const unlockNode = (nodeId: string) => {
    setNodes((prev) => {
      const node = prev.find((n) => n.id === nodeId);
      if (!node || node.status !== "available") return prev;
      const toUnlock = new Set(node.unlocks ?? []);
      return prev.map((n) => {
        if (n.id === nodeId) return { ...n, status: "completed" as NodeStatus };
        if (toUnlock.has(n.id) && n.status === "locked") return { ...n, status: "available" as NodeStatus };
        return n;
      });
    });
  };

  const handleNodeClick = (node: SkillNode) => {
    setSelectedNodeId(node.id);
    setSelectedPath(node.branch);
    setHasInteractedMap(true);
    if (node.kind === "boss") {
      setBossNode(node);
      return;
    }
    if (node.status === "available") setMissionNode(node);
  };

  const startOrContinuePath = () => {
    if (!nextAvailableNode) return;
    setSelectedNodeId(nextAvailableNode.id);
    setSelectedPath(nextAvailableNode.branch);
    setHasInteractedMap(true);
    if (nextAvailableNode.kind === "mission") setMissionNode(nextAvailableNode);
  };

  const handleStartOrContinue = startOrContinuePath;

  const handleMissionComplete = () => {
    if (!missionNode) return;
    unlockNode(missionNode.id);
    setMissionNode(null);
  };

  const submitBoss = (pass: boolean) => {
    if (!bossNode) return;
    const result: BossResult = {
      tech: pass ? 10 : 4,
      soft: pass ? 8 : 5,
      strategy: pass ? 9 : 4,
      execution: pass ? 10 : 3,
      status: pass ? "pass" : "fail",
    };

    setMissionResult(result);
    setRadarScore((prev) => ({
      tech: prev.tech + result.tech,
      soft: prev.soft + result.soft,
      strategy: prev.strategy + result.strategy,
      execution: prev.execution + result.execution,
    }));

    if (pass && bossNode.status === "available") unlockNode(bossNode.id);
    setBossNode(null);
  };

  const radarData = [
    { metric: "Tech", value: radarScore.tech },
    { metric: "Soft", value: radarScore.soft },
    { metric: "Strategy", value: radarScore.strategy },
    { metric: "Execution", value: radarScore.execution },
  ];

  const ActiveIcon = BRANCH_META[activeBranch].icon;
  const missionContentMeta = {
    video: {
      title: "Contenido en video",
      description: "Mira el video breve del nodo y toma nota de 2 aprendizajes aplicables.",
    },
    lectura: {
      title: "Lectura guiada",
      description: "Lee el material del nodo y resume la idea central en una frase accionable.",
    },
    prueba: {
      title: "Prueba práctica",
      description: "Resuelve la mini-prueba del nodo para validar comprensión antes de avanzar.",
    },
  } as const;

  return (
    <div className="min-h-screen bg-[#090b12] text-slate-100 flex flex-col">
      <style>{`
        .deep-space { background: radial-gradient(circle at 50% 45%, #101827 0%, #080b14 55%, #05070d 100%); }
        .dot-grid { background-image: radial-gradient(rgba(255,255,255,0.10) .7px, transparent .7px); background-size: 24px 24px; transition: transform .15s ease-out; }
        .glass-node { backdrop-filter: blur(9px); background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.18); }
        .locked-node { filter: grayscale(1); opacity: .4; }
        .pulse-glow { animation: pulseGlow 1.6s infinite ease-in-out; }
        .energy-flow { stroke-dasharray: 8 18; animation: flow 2.3s linear infinite; }
        @keyframes flow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
        @keyframes pulseGlow { 0%,100%{ box-shadow: 0 0 10px var(--glow); } 50% { box-shadow: 0 0 25px var(--glow), 0 0 40px var(--glow); } }
      `}</style>

      <Navbar />

      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_520px] gap-6">
          <section className="rounded-[2rem] border border-white/10 deep-space overflow-hidden relative">
            <div className="p-6 border-b border-white/10 flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-extrabold">Árbol de Progreso</h1>
                <p className="text-[10px] tracking-[0.2em] text-slate-400 mt-2">PROGRESIÓN TÁCTICA • RED DE MISIONES</p>
              </div>
              <div className="flex flex-col gap-2">
                <button onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.1).toFixed(2))))} className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center"><ZoomIn className="h-4 w-4" /></button>
                <button onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))))} className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center"><ZoomOut className="h-4 w-4" /></button>
                <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 text-xs">◎</button>
              </div>
            </div>

            <div
              className="relative overflow-hidden h-[920px]"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
                const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
                setBgShift({ x: dx * 18, y: dy * 18 });
                if (!dragRef.current) return;
                setPan((p) => ({ x: p.x + (e.clientX - dragRef.current.x), y: p.y + (e.clientY - dragRef.current.y) }));
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseDown={(e) => {
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseUp={() => {
                dragRef.current = null;
              }}
              onMouseLeave={() => {
                dragRef.current = null;
              }}
            >
              <div className="dot-grid absolute inset-0" style={{ transform: `translate(${bgShift.x}px, ${bgShift.y}px)` }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[920px] h-[920px]" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "50% 50%" }}>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 920 920" fill="none">
                    <defs>
                      <radialGradient id="sphere" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#131b2f" stopOpacity="0.95" />
                        <stop offset="65%" stopColor="#0a111f" stopOpacity="0.82" />
                        <stop offset="100%" stopColor="#060911" stopOpacity="1" />
                      </radialGradient>
                    </defs>
                    <circle cx={CENTER.x} cy={CENTER.y} r="360" fill="url(#sphere)" stroke="rgba(139,189,255,.16)" />
                    <circle cx={CENTER.x} cy={CENTER.y} r="250" stroke="rgba(139,189,255,.08)" />
                    <circle cx={CENTER.x} cy={CENTER.y} r="130" stroke="rgba(139,189,255,.06)" />

                    {LINKS.map((link) => {
                      const from = nodeMap[link.from];
                      const to = nodeMap[link.to];
                      if (!from || !to) return null;
                      const unlocked = to.status !== "locked";
                      const focused = highlightedPath ? highlightedPath === link.branch : true;
                      const d = bezierPath(from, to);
                      return (
                        <g key={`${link.from}-${link.to}`} opacity={focused ? 1 : 0.12}>
                          <path d={d} stroke="rgba(148,163,184,.35)" strokeWidth="1.4" fill="none" />
                          {unlocked && <path d={d} className="energy-flow" stroke={BRANCH_META[link.branch].glow} strokeWidth="2.2" fill="none" />}
                        </g>
                      );
                    })}
                  </svg>

                  <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-white/10" style={{ left: CENTER.x, top: CENTER.y, width: 28, height: 28, boxShadow: "0 0 24px rgba(255,255,255,.45)" }} />
                  <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-white/5" style={{ left: CENTER.x, top: CENTER.y, width: 60, height: 60, boxShadow: "0 0 36px rgba(255,255,255,.22)" }} />

                  {nodes.map((node) => {
                    const style = BRANCH_META[node.branch];
                    const Icon = node.icon;
                    const faded = highlightedPath ? node.branch !== highlightedPath : false;
                    const selected = selectedNode.id === node.id;
                    const isBoss = node.kind === "boss";

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleNodeClick(node)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 glass-node flex items-center justify-center transition-all ${faded ? "opacity-20" : "opacity-100"} ${node.status === "locked" ? "locked-node" : ""} ${node.status === "available" ? "pulse-glow" : ""}`}
                        style={{
                          left: node.x,
                          top: node.y,
                          width: isBoss ? 40 : 20,
                          height: isBoss ? 40 : 20,
                          borderColor: style.glow,
                          color: node.status === "completed" ? "#020617" : "#cbd5e1",
                          background: node.status === "completed" ? style.glow : "rgba(255,255,255,0.06)",
                          clipPath: isBoss ? "polygon(25% 6%,75% 6%,94% 50%,75% 94%,25% 94%,6% 50%)" : "none",
                          boxShadow: selected ? `0 0 28px ${style.glow}` : undefined,
                          ["--glow" as string]: style.glow,
                        }}
                      >
                        {node.status === "locked" ? <Lock className="h-3 w-3" /> : isBoss ? <Diamond className="h-4 w-4" /> : <Icon className="h-3 w-3" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-5">
            <p className="text-[11px] tracking-[0.2em] text-slate-400">PATH SELECTION DASHBOARD</p>

            <div className="grid grid-cols-2 gap-3">
              {BRANCHES.map((branch) => {
                const meta = BRANCH_META[branch];
                const Icon = meta.icon;
                const active = activeBranch === branch;
                return (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => {
                      setSelectedPath(branch);
                      setHasInteractedMap(true);
                    }}
                    className={`rounded-2xl border p-4 text-left transition ${active ? "bg-white/10" : "bg-white/5 border-white/5"}`}
                    style={{ borderColor: active ? meta.glow : undefined }}
                  >
                    <Icon className="h-5 w-5 mb-2" style={{ color: meta.glow }} />
                    <p className="text-xs font-semibold uppercase tracking-wider">{meta.name}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{meta.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs text-slate-400">NIVEL ÉLITE</p>
              <h2 className="text-4xl font-extrabold mt-1">
                Ruta <span style={{ color: BRANCH_META[activeBranch].glow }}>{BRANCH_META[activeBranch].name.replace("The ", "")}</span>
              </h2>
              <p className="text-sm text-slate-300 mt-3">{BRANCH_META[activeBranch].summary}</p>
              <div className="mt-4 flex items-center gap-3">
                <ActiveIcon className="h-5 w-5" style={{ color: BRANCH_META[activeBranch].glow }} />
                <p className="text-sm font-medium">{selectedNode.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_120px] gap-4 items-center">
              <div>
                <p className="text-xs text-slate-400 mb-1">Progreso del path</p>
                <div className="h-2 bg-slate-800 rounded"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_META[activeBranch].glow }} /></div>
                <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} nodos completados</p>
              </div>
              <div className="rounded-2xl border border-white/10 p-3 text-center">
                <p className="text-3xl font-black" style={{ color: BRANCH_META[activeBranch].glow }}>{pathProgress}%</p>
                <p className="text-[10px] text-slate-400">Dominio de ruta</p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 p-4 space-y-2">
              <p className="text-sm font-semibold">Descripción breve del path</p>
              <p className="text-sm text-slate-300">{BRANCH_META[activeBranch].name} ({BRANCH_META[activeBranch].subtitle}): {BRANCH_META[activeBranch].summary}</p>
              <p className="text-xs text-slate-400">Regla: cada nodo exige una misión aplicada antes de desbloquear el siguiente.</p>
            </div>

            <Button onClick={handleStartOrContinue} disabled={!nextAvailableNode} className="w-full" style={{ backgroundColor: BRANCH_META[activeBranch].glow, color: "#0b1020" }}>
              {completedCount === 0 ? "Iniciar ruta" : completedCount >= pathNodes.length ? "Ruta completada" : "Continuar misión"}
            </Button>
            <Button
              onClick={() => (selectedNode.kind === "boss" ? setBossNode(selectedNode) : selectedNode.status === "available" ? setMissionNode(selectedNode) : null)}
              className="w-full"
              variant="secondary"
              disabled={selectedNode.status === "locked"}
            >
              {selectedNode.kind === "boss" ? "Abrir Boss Room" : "Abrir misión"}
            </Button>
          </aside>
        </div>
      </main>

      {missionNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold mb-1">{missionNode.title}</h3>
            <p className="text-sm text-slate-300 mb-4">{missionNode.description} · {missionNode.hint}</p>
            <div className="rounded-xl border border-white/10 bg-black/30 p-4 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400">{missionContentMeta[missionNode.contentType ?? "lectura"].title}</p>
                <p className="text-sm text-slate-200 mt-1">{missionContentMeta[missionNode.contentType ?? "lectura"].description}</p>
              </div>

              {missionNode.contentType === "video" && missionNode.contentUrl ? (
                <video controls className="w-full rounded-xl border border-white/10" src={missionNode.contentUrl} />
              ) : missionNode.contentType === "prueba" ? (
                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-200 space-y-2">
                  <p className="font-semibold">Mini-prueba del nodo</p>
                  <p>¿Cuál es la acción más crítica para completar este nodo con impacto real?</p>
                  <ul className="list-disc list-inside text-xs text-slate-300">
                    <li>Definir objetivo y métrica de éxito.</li>
                    <li>Ejecutar una acción concreta en tu contexto.</li>
                    <li>Registrar evidencia del resultado.</li>
                  </ul>
                </div>
              ) : (
                <div className="rounded-lg border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-200">
                  <p className="font-semibold mb-2">Lectura breve del nodo</p>
                  <p>Este contenido explica el contexto, un marco de decisión y un ejemplo de aplicación para llevar la teoría a práctica inmediata.</p>
                </div>
              )}

              <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
                <li>Define una micro-meta medible para este nodo.</li>
                <li>Completa el contenido (video, lectura o prueba) y toma nota.</li>
                <li>Registra el aprendizaje clave antes de desbloquear.</li>
              </ul>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setMissionNode(null)}>Cerrar</Button>
              <Button onClick={handleMissionComplete}>Completar misión y desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-3xl border border-violet-400/40 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold">Boss Room · {bossNode.title}</h3>
            <p className="text-sm text-slate-300 mt-2">Escenario In-Basket: prioriza incidentes críticos con impacto técnico y humano.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button onClick={() => submitBoss(true)}>Resolver misión (PASS)</Button>
              <Button variant="secondary" onClick={() => submitBoss(false)}>Resolver misión (FAIL)</Button>
            </div>
            <Button variant="outline" className="mt-4" onClick={() => setBossNode(null)}>Cerrar</Button>
          </div>
        </div>
      )}

      {missionResult && (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl border border-emerald-400/30 bg-black/80 p-4 text-sm">
          <p className="font-bold text-emerald-300">Misión Cumplida</p>
          <p>Tech +{missionResult.tech} · Soft +{missionResult.soft} · Strategy +{missionResult.strategy} · Execution +{missionResult.execution}</p>
          <p className="text-xs text-slate-400 mt-1">Estado: {missionResult.status.toUpperCase()}</p>
          <Button variant="outline" className="mt-2" onClick={() => setMissionResult(null)}>Ok</Button>
        </div>
      )}

        {/* PANEL HUD DERECHO */}
        <aside className="w-[420px] hud-panel flex flex-col p-10 z-30">
          <div className="flex-1 space-y-10">
            {currentInfo ? (
              <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10" style={{ color: BRANCH_META[currentInfo.branch].glow }}>
                    {(() => { const Ico = BRANCH_META[currentInfo.branch].icon; return <Ico size={28} /> })()}
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black tracking-[0.4em] text-white/30 uppercase">Protocolo {currentInfo.branch}</h3>
                    <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">{currentInfo.title}</h2>
                  </div>
                </div>

                <div className="space-y-8">
                  <section className="relative">
                    <h4 className="flex items-center gap-2 text-[11px] font-bold text-amber-500 tracking-[0.2em] uppercase mb-3">
                      <Info size={14}/> Datos de Misión
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-amber-500/30 pl-5 italic">
                      "{currentInfo.description}"
                    </p>
                  </section>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase mb-1"><Clock size={12}/> Duración</div>
                      <p className="text-lg font-black text-white">{currentInfo.duration}</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase mb-1"><Flame size={12}/> Dificultad</div>
                      <p className="text-lg font-black text-white uppercase">{currentInfo.difficulty}</p>
                    </div>
                  </div>

                  <section className="bg-white/5 p-5 rounded-2xl border border-white/5">
                    <h4 className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-3 flex items-center gap-2">
                      <Zap size={13} className="text-yellow-500"/> Efectos de Rama
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                      {BRANCH_META[currentInfo.branch].lore}
                    </p>
                  </section>

                  <div className="pt-2">
                    <div className="flex justify-between text-[10px] font-black mb-2 uppercase tracking-widest">
                      <span className="text-slate-500">Estado de Acceso</span>
                      <span style={{ color: currentInfo.status === 'locked' ? '#ef4444' : BRANCH_META[currentInfo.branch].glow }}>
                        {currentInfo.status === 'locked' ? 'Bloqueado por Red' : 'Sincronizado'}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full transition-all duration-700" 
                        style={{ 
                          width: currentInfo.status === 'completed' ? '100%' : currentInfo.status === 'available' ? '50%' : '5%',
                          backgroundColor: currentInfo.status === 'locked' ? '#ef4444' : BRANCH_META[currentInfo.branch].glow 
                        }} />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col">
                <div className="mb-12">
                  <h2 className="text-4xl font-black italic mb-3 tracking-tighter">ESTADO GLOBAL</h2>
                  <p className="text-[11px] text-slate-500 font-bold tracking-[0.4em] uppercase">Visualización de Dominio</p>
                </div>
                
                <div className="space-y-5">
                  <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5 flex items-center gap-8 shadow-2xl">
                    <div className="h-16 w-16 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                      <BarChart3 size={32} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total Nodos</p>
                      <p className="text-4xl font-black">{completedCount} <span className="text-base text-slate-600">/ 25</span></p>
                    </div>
                  </div>

                  <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Progresión por Rama</p>
                    <div className="space-y-6">
                      {BRANCHES.map(b => {
                        const branchCompleted = nodes.filter(n => n.branch === b && n.status === 'completed').length;
                        const percentage = Math.round((branchCompleted / 6) * 100);
                        return (
                          <div key={b} className="group">
                            <div className="flex justify-between items-end mb-2">
                              <span className="text-[11px] font-black text-slate-400 group-hover:text-white transition-colors uppercase tracking-widest">{BRANCH_META[b].name}</span>
                              <span className="text-[11px] font-black" style={{ color: BRANCH_META[b].glow }}>{percentage}%</span>
                            </div>
                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full transition-all duration-1000" style={{ width: `${percentage}%`, backgroundColor: BRANCH_META[b].glow }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-auto p-8 bg-amber-500/5 rounded-[2.5rem] border border-amber-500/10">
                  <p className="text-[11px] font-black text-amber-500 uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                    <Zap size={14} /> Transmisión Activa
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed italic">"Pasa el cursor sobre los nodos bloqueados para analizar sus requisitos de acceso y tiempo estimado de conquista."</p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* MODAL DE CONTENIDO */}
      {activeNode && activeNode.status !== "locked" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-3xl">
          <div className="bg-[#050508] border border-white/10 max-w-6xl w-full rounded-[3.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95">
            <div className="p-12 border-b border-white/5 flex justify-between items-center bg-white/5">
              <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase">{activeNode.title}</h2>
              <button onClick={() => setActiveNode(null)} className="h-14 w-14 flex items-center justify-center hover:bg-white/10 rounded-full transition text-white/50"><X size={32} /></button>
            </div>
            <div className="p-12 grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <p className="text-slate-300 text-xl font-medium leading-relaxed italic">"{activeNode.description}"</p>
                {activeNode.status !== "completed" ? (
                   <Button className="w-full h-20 rounded-[2rem] font-black text-2xl tracking-tighter shadow-xl hover:scale-[1.02] transition-transform" 
                     style={{ backgroundColor: BRANCH_META[activeNode.branch].glow, color: '#000' }} 
                     onClick={() => completeNode(activeNode.id)}>
                     CONQUISTAR ESTA FASE
                   </Button>
                ) : <div className="h-20 flex items-center justify-center bg-green-500/10 text-green-500 rounded-[2rem] font-black uppercase tracking-[0.3em]">Acceso Concedido</div>}
              </div>
              <div className="aspect-video bg-black rounded-[3rem] border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl">
                {activeNode.type === 'video' ? <video src={activeNode.content} controls className="w-full h-full object-cover" /> : <Layers size={80} className="text-white/5" />}
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default StudyCatalog;
