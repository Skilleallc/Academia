import { ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { Radar, RadarChart, PolarAngleAxis, PolarGrid, ResponsiveContainer } from "recharts";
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
type NodeKind = "video" | "boss";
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
  videoUrl?: string;
};

type RadarScore = { tech: number; soft: number; strategy: number; execution: number };
type BossResult = RadarScore & { status: "pass" | "fail" };
type LinkPath = { from: string; to: string; branch: BranchKey };

const CENTER = { x: 460, y: 460 };
const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const STORAGE_KEY = "study-catalog-progress-v3";
const RADAR_KEY = "study-catalog-radar-v3";

const BRANCH_STYLES: Record<BranchKey, { glow: string }> = {
  hunter: { glow: "#22d3ee" },
  mindset: { glow: "#a855f7" },
  architect: { glow: "#10b981" },
  connector: { glow: "#f59e0b" },
};

const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [
    { x: 110, y: 460 },
    { x: 165, y: 460 },
    { x: 220, y: 460 },
    { x: 275, y: 460 },
    { x: 330, y: 460 },
    { x: 385, y: 460 },
    { x: 430, y: 460 },
  ],
  mindset: [
    { x: 460, y: 110 },
    { x: 460, y: 165 },
    { x: 460, y: 220 },
    { x: 460, y: 275 },
    { x: 460, y: 330 },
    { x: 460, y: 385 },
    { x: 460, y: 430 },
  ],
  architect: [
    { x: 810, y: 460 },
    { x: 755, y: 460 },
    { x: 700, y: 460 },
    { x: 645, y: 460 },
    { x: 590, y: 460 },
    { x: 535, y: 460 },
    { x: 490, y: 460 },
  ],
  connector: [
    { x: 460, y: 810 },
    { x: 460, y: 755 },
    { x: 460, y: 700 },
    { x: 460, y: 645 },
    { x: 460, y: 590 },
    { x: 460, y: 535 },
    { x: 460, y: 490 },
  ],
};

const NODE_META: Record<BranchKey, Array<{ title: string; hint: string; description: string; icon: ComponentType<{ className?: string }> }>> = {
  hunter: [
    { title: "V1 Radar", hint: "Lectura macro inicial.", description: "Inicio Hunter.", icon: Globe },
    { title: "V2 Sesgo", hint: "Dirección y narrativa.", description: "Valida sesgo.", icon: Coins },
    { title: "V3 Setup", hint: "Confirmaciones de entrada.", description: "Filtra setups.", icon: Target },
    { title: "V4 Risk", hint: "Riesgo e invalidación.", description: "Protege capital.", icon: Layers },
    { title: "V5 Ejecución", hint: "Timing y gestión.", description: "Optimiza ejecución.", icon: PlayCircle },
    { title: "V6 Review", hint: "Journaling y métricas.", description: "Iteración y mejora.", icon: Heart },
    { title: "Boss Hunter", hint: "Test integral.", description: "Misión final Hunter.", icon: Skull },
  ],
  mindset: [
    { title: "V1 Foco", hint: "Hábitos de concentración.", description: "Inicio Mindset.", icon: Brain },
    { title: "V2 Atención", hint: "Bloques profundos.", description: "Reduce distracciones.", icon: Heart },
    { title: "V3 Resiliencia", hint: "Responder al error.", description: "Constancia mental.", icon: Layers },
    { title: "V4 Energía", hint: "Gestión cognitiva.", description: "Ritmos eficientes.", icon: PlayCircle },
    { title: "V5 Identidad", hint: "Narrativa interna.", description: "Mentalidad crecimiento.", icon: Target },
    { title: "V6 Decisión", hint: "Bajo presión.", description: "Mejor criterio.", icon: Users },
    { title: "Boss Mindset", hint: "Caso de presión.", description: "Misión final Mindset.", icon: Skull },
  ],
  architect: [
    { title: "V1 Scope", hint: "Problema y valor.", description: "Inicio Architect.", icon: Cpu },
    { title: "V2 Discovery", hint: "Investigación de usuario.", description: "Define hipótesis.", icon: Layers },
    { title: "V3 Diseño", hint: "Modelado por capas.", description: "Solución escalable.", icon: Target },
    { title: "V4 Priorización", hint: "Roadmap impacto.", description: "Ordena valor.", icon: PlayCircle },
    { title: "V5 Entrega", hint: "Iteración rápida.", description: "Calidad incremental.", icon: Coins },
    { title: "V6 Observabilidad", hint: "Métricas y señales.", description: "Mide salud.", icon: Heart },
    { title: "Boss Architect", hint: "Reto técnico.", description: "Misión final Architect.", icon: Skull },
  ],
  connector: [
    { title: "V1 Comunicación", hint: "Escucha activa.", description: "Inicio Connector.", icon: MessageCircle },
    { title: "V2 Feedback", hint: "Loops continuos.", description: "Cultura de mejora.", icon: Users },
    { title: "V3 Facilitación", hint: "Alinea decisiones.", description: "Conversaciones clave.", icon: Target },
    { title: "V4 Engagement", hint: "Rituales efectivos.", description: "Sube compromiso.", icon: Heart },
    { title: "V5 Stakeholders", hint: "Mapeo de influencia.", description: "Gestiona expectativas.", icon: Layers },
    { title: "V6 Negociación", hint: "Acuerdos sostenibles.", description: "Conecta intereses.", icon: Coins },
    { title: "Boss Connector", hint: "Simulación liderazgo.", description: "Misión final Connector.", icon: Skull },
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
      kind: index === 6 ? "boss" : "video",
      icon: NODE_META[branch][index].icon,
      x: point.x,
      y: point.y,
      unlocks: index < 6 ? [`${branch}-v${index + 2}`] : undefined,
      status: index === 0 ? "available" : "locked",
      videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    })),
  );

const LINKS: LinkPath[] = BRANCHES.flatMap((branch) =>
  PATH_COORDS[branch].slice(0, -1).map((_, idx) => ({ from: `${branch}-v${idx + 1}`, to: `${branch}-v${idx + 2}`, branch })),
);

const bezierPath = (from: { x: number; y: number }, to: { x: number; y: number }) => {
  const cx = (from.x + to.x) / 2;
  const cy = (from.y + to.y) / 2;
  const bend = from.x === to.x || from.y === to.y ? 0 : 14;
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
    // silent fallback
  }
};

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createNodes();
    try {
      const parsed = JSON.parse(raw) as SkillNode[];
      return parsed.length ? parsed : createNodes();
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
  const [videoNode, setVideoNode] = useState<SkillNode | null>(null);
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

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const selectedNode = nodeMap[selectedNodeId] ?? nodes[0];
  const activeBranch = selectedPath ?? selectedNode.branch;
  const highlightedPath = hasInteractedMap ? activeBranch : null;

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
    if (node.status === "available") setVideoNode(node);
  };

  const handleStartOrContinue = () => {
    if (!nextAvailableNode) return;
    setSelectedNodeId(nextAvailableNode.id);
    setSelectedPath(nextAvailableNode.branch);
    setHasInteractedMap(true);
    if (nextAvailableNode.kind === "video") setVideoNode(nextAvailableNode);
  };

  const handleVideoEnded = () => {
    if (!videoNode) return;
    unlockNode(videoNode.id);
    setVideoNode(null);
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

  return (
    <div className="min-h-screen bg-[#090b12] text-slate-100 flex flex-col">
      <style>{`
        .deep-space { background: radial-gradient(circle at 50% 50%, #1a1a1a 0%, #0a0a0a 65%, #06070b 100%); }
        .dot-grid { background-image: radial-gradient(rgba(255,255,255,0.12) 0.7px, transparent 0.7px); background-size: 24px 24px; transition: transform .15s ease-out; }
        .glass-node { backdrop-filter: blur(9px); background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.18); }
        .locked-node { filter: grayscale(1); opacity: .4; }
        .pulse-glow { animation: pulseGlow 1.6s infinite ease-in-out; }
        .energy-flow { stroke-dasharray: 8 18; animation: flow 2.3s linear infinite; }
        @keyframes flow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
        @keyframes pulseGlow { 0%,100%{ box-shadow: 0 0 10px var(--glow); } 50% { box-shadow: 0 0 25px var(--glow), 0 0 40px var(--glow); } }
      `}</style>

      <Navbar />
      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_480px] gap-6">
          <section className="rounded-[2rem] border border-white/10 bg-[#0b0b0e] overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-start justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold">Evolution Sphere</h1>
                <p className="text-xs mt-2 tracking-[0.2em] text-slate-500">4 PATHS · 7 NODES EACH · 1 BOSS PER PATH</p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.1).toFixed(2))))}
                  className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.1).toFixed(2))))}
                  className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
              </div>
            </div>

      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_460px] gap-6">
          <section className="rounded-[2rem] border border-white/10 deep-space overflow-hidden relative">
            <div className="absolute top-4 right-4 z-30 rounded-2xl border border-white/10 bg-black/40 p-2 w-48 h-36">
              <p className="text-[10px] uppercase text-slate-400 mb-1">Mini Radar</p>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,.2)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "#cbd5e1", fontSize: 10 }} />
                  <Radar dataKey="value" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.35} animationDuration={700} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-6 border-b border-white/10 flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-extrabold">SkillTree Atlas</h1>
                <p className="text-[10px] tracking-[0.18em] text-slate-400 mt-2">DEEP SPACE • INTERACTIVE PATHS</p>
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
                setPan((p) => ({ x: p.x + (e.clientX - dragRef.current!.x), y: p.y + (e.clientY - dragRef.current!.y) }));
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseDown={(e) => { dragRef.current = { x: e.clientX, y: e.clientY }; }}
              onMouseUp={() => { dragRef.current = null; }}
              onMouseLeave={() => { dragRef.current = null; }}
            >
              <div className="dot-grid absolute inset-0" style={{ transform: `translate(${bgShift.x}px, ${bgShift.y}px)` }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[920px] h-[920px]" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "50% 50%" }}>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 920 920" fill="none">
                    <defs>
                      <radialGradient id="sphere" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#141b33" stopOpacity="0.9" />
                        <stop offset="70%" stopColor="#0d1327" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#090d18" stopOpacity="1" />
                      </radialGradient>
                    </defs>
                    <circle cx={CENTER.x} cy={CENTER.y} r="360" fill="url(#sphere)" stroke="rgba(139,189,255,.2)" />
                    <circle cx={CENTER.x} cy={CENTER.y} r="250" stroke="rgba(139,189,255,.08)" />
                    <path d={`M ${CENTER.x - 360} ${CENTER.y} L ${CENTER.x + 360} ${CENTER.y}`} stroke="rgba(139,189,255,.25)" />
                    <path d={`M ${CENTER.x} ${CENTER.y - 360} L ${CENTER.x} ${CENTER.y + 360}`} stroke="rgba(139,189,255,.25)" />

                    {LINKS.map((link) => {
                      const from = nodeMap[link.from];
                      const to = nodeMap[link.to];
                      if (!from || !to) return null;
                      const unlocked = to.status !== "locked";
                      const focused = highlightedPath ? highlightedPath === link.branch : true;
                      const d = bezierPath(from, to);
                      return (
                        <g key={`${link.from}-${link.to}`} opacity={focused ? 1 : 0.15}>
                          <path d={d} stroke="rgba(148,163,184,.35)" strokeWidth="1.4" fill="none" />
                          {unlocked && <path d={d} className="energy-flow" stroke={BRANCH_STYLES[link.branch].glow} strokeWidth="2.2" fill="none" />}
                        </g>
                      );
                    })}
                  </svg>

                  {nodes.map((node) => {
                    const style = BRANCH_STYLES[node.branch];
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
                          width: isBoss ? 42 : 20,
                          height: isBoss ? 42 : 20,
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
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} nodos completados</p>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <h2 className="text-xl font-extrabold wide-title">NODE BRIEF</h2>
            <p className="text-lg font-bold">{selectedNode.title}</p>
            <p className="text-sm text-slate-300">{selectedNode.description}</p>
            <p className="text-xs text-slate-400">Hint: {selectedNode.hint}</p>
            <p className="text-xs">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>

            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-xs text-slate-400 mb-1">Progreso path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded mt-2"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} /></div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} completados</p>
            </div>

            <Button onClick={startOrContinuePath} disabled={!nextAvailableNode} className="w-full">
              {completedCount === 0 ? "Empezar path" : completedCount >= pathNodes.length ? "Path completado" : "Continuar path"}
            </Button>

            <Button onClick={() => selectedNode.kind === "boss" ? setBossNode(selectedNode) : selectedNode.status === "available" ? setVideoNode(selectedNode) : null} className="w-full" variant="secondary" disabled={selectedNode.status === "locked"}>
              {selectedNode.kind === "boss" ? "Abrir Boss Room" : "Abrir Video"}
            </Button>
          </aside>
        </div>
      </main>

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={onVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={onVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <h2 className="text-xl font-extrabold wide-title">NODE BRIEF</h2>
            <p className="text-lg font-bold">{selectedNode.title}</p>
            <p className="text-sm text-slate-300">{selectedNode.description}</p>
            <p className="text-xs text-slate-400">Hint: {selectedNode.hint}</p>
            <p className="text-xs">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>

            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-xs text-slate-400 mb-1">Progreso path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded mt-2"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} /></div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} completados</p>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <h2 className="text-xl font-extrabold tracking-[0.18em]">NODE BRIEF</h2>
            <p className="text-lg font-bold">{selectedNode.title}</p>
            <p className="text-sm text-slate-300">{selectedNode.description}</p>
            <p className="text-xs text-slate-400">Hint: {selectedNode.hint}</p>
            <p className="text-xs">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>

            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-xs text-slate-400 mb-1">Progreso path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded mt-2"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} /></div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} completados</p>
            </div>

            <Button onClick={handleStartOrContinue} disabled={!nextAvailableNode} className="w-full">
              {completedCount === 0 ? "Empezar path" : completedCount >= pathNodes.length ? "Path completado" : "Continuar path"}
            </Button>
            <Button onClick={() => (selectedNode.kind === "boss" ? setBossNode(selectedNode) : selectedNode.status === "available" ? setVideoNode(selectedNode) : null)} className="w-full" variant="secondary" disabled={selectedNode.status === "locked"}>
              {selectedNode.kind === "boss" ? "Abrir Boss Room" : "Abrir Video"}
            </Button>
          </aside>
        </div>
      </main>

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={handleVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={handleVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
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

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={onVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={onVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <h2 className="text-xl font-extrabold wide-title">NODE BRIEF</h2>
            <p className="text-lg font-bold">{selectedNode.title}</p>
            <p className="text-sm text-slate-300">{selectedNode.description}</p>
            <p className="text-xs text-slate-400">Hint: {selectedNode.hint}</p>
            <p className="text-xs">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>

            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-xs text-slate-400 mb-1">Progreso path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded mt-2"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} /></div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} completados</p>
            </div>

            <Button onClick={startOrContinuePath} disabled={!nextAvailableNode} className="w-full">
              {completedCount === 0 ? "Empezar path" : completedCount >= pathNodes.length ? "Path completado" : "Continuar path"}
            </Button>

            <Button onClick={() => selectedNode.kind === "boss" ? setBossNode(selectedNode) : selectedNode.status === "available" ? setVideoNode(selectedNode) : null} className="w-full" variant="secondary" disabled={selectedNode.status === "locked"}>
              {selectedNode.kind === "boss" ? "Abrir Boss Room" : "Abrir Video"}
            </Button>
          </aside>
        </div>
      </main>

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={onVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={onVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-3xl border border-violet-400/40 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold">Boss Room · {bossNode.title}</h3>
            <p className="text-sm text-slate-300 mt-2">Escenario In-Basket: prioriza incidentes de producto con impacto técnico y humano.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button onClick={() => submitBossChallenge(true)}>Resolver misión (PASS)</Button>
              <Button variant="secondary" onClick={() => submitBossChallenge(false)}>Resolver misión (FAIL)</Button>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <h2 className="text-xl font-extrabold wide-title">NODE BRIEF</h2>
            <p className="text-lg font-bold">{selectedNode.title}</p>
            <p className="text-sm text-slate-300">{selectedNode.description}</p>
            <p className="text-xs text-slate-400">Hint: {selectedNode.hint}</p>
            <p className="text-xs">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>

            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-xs text-slate-400 mb-1">Progreso path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded mt-2"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} /></div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} completados</p>
            </div>

            <Button onClick={startOrContinuePath} disabled={!nextAvailableNode} className="w-full">
              {completedCount === 0 ? "Empezar path" : completedCount >= pathNodes.length ? "Path completado" : "Continuar path"}
            </Button>

            <Button onClick={() => selectedNode.kind === "boss" ? setBossNode(selectedNode) : selectedNode.status === "available" ? setVideoNode(selectedNode) : null} className="w-full" variant="secondary" disabled={selectedNode.status === "locked"}>
              {selectedNode.kind === "boss" ? "Abrir Boss Room" : "Abrir Video"}
            </Button>
          </aside>
        </div>
      </main>

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={onVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={onVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-3xl border border-violet-400/40 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold">Boss Room · {bossNode.title}</h3>
            <p className="text-sm text-slate-300 mt-2">Escenario In-Basket: prioriza incidentes de producto con impacto técnico y humano.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button onClick={() => submitBossChallenge(true)}>Resolver misión (PASS)</Button>
              <Button variant="secondary" onClick={() => submitBossChallenge(false)}>Resolver misión (FAIL)</Button>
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

      {missionResult && (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl border border-emerald-400/30 bg-black/80 p-4 text-sm">
          <p className="font-bold text-emerald-300">Misión Cumplida</p>
          <p>Tech +{missionResult.tech} · Soft +{missionResult.soft} · Strategy +{missionResult.strategy} · Execution +{missionResult.execution}</p>
          <p className="text-xs text-slate-400 mt-1">Estado: {missionResult.status.toUpperCase()}</p>
          <Button variant="outline" className="mt-2" onClick={() => setMissionResult(null)}>Ok</Button>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-3xl border border-violet-400/40 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold">Boss Room · {bossNode.title}</h3>
            <p className="text-sm text-slate-300 mt-2">Escenario In-Basket: prioriza incidentes de producto con impacto técnico y humano.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button onClick={() => submitBossChallenge(true)}>Resolver misión (PASS)</Button>
              <Button variant="secondary" onClick={() => submitBossChallenge(false)}>Resolver misión (FAIL)</Button>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <h2 className="text-xl font-extrabold tracking-[0.18em]">NODE BRIEF</h2>
            <p className="text-lg font-bold">{selectedNode.title}</p>
            <p className="text-sm text-slate-300">{selectedNode.description}</p>
            <p className="text-xs text-slate-400">Hint: {selectedNode.hint}</p>
            <p className="text-xs">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>

            <div className="rounded-xl border border-white/10 p-3">
              <p className="text-xs text-slate-400 mb-1">Progreso path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded mt-2"><div className="h-full rounded" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} /></div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} completados</p>
            </div>

            <Button onClick={handleStartOrContinue} disabled={!nextAvailableNode} className="w-full">
              {completedCount === 0 ? "Empezar path" : completedCount >= pathNodes.length ? "Path completado" : "Continuar path"}
            </Button>
            <Button onClick={() => (selectedNode.kind === "boss" ? setBossNode(selectedNode) : selectedNode.status === "available" ? setVideoNode(selectedNode) : null)} className="w-full" variant="secondary" disabled={selectedNode.status === "locked"}>
              {selectedNode.kind === "boss" ? "Abrir Boss Room" : "Abrir Video"}
            </Button>
          </aside>
        </div>
      </main>

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={handleVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={handleVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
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

      {videoNode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-3xl border border-white/20 bg-[#0b0f18] p-6 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-bold mb-3">{videoNode.title}</h3>
            <video controls autoPlay onEnded={onVideoEnded} className="w-full rounded-xl border border-white/10" src={videoNode.videoUrl} />
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Cerrar</Button>
              <Button onClick={onVideoEnded}>Simular fin y desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-3xl border border-violet-400/40 bg-[#0b0f18] p-6">
            <h3 className="text-xl font-bold">Boss Room · {bossNode.title}</h3>
            <p className="text-sm text-slate-300 mt-2">Escenario In-Basket: prioriza incidentes de producto con impacto técnico y humano.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button onClick={() => submitBossChallenge(true)}>Resolver misión (PASS)</Button>
              <Button variant="secondary" onClick={() => submitBossChallenge(false)}>Resolver misión (FAIL)</Button>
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

      {missionResult && (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl border border-emerald-400/30 bg-black/80 p-4 text-sm">
          <p className="font-bold text-emerald-300">Misión Cumplida</p>
          <p>Tech +{missionResult.tech} · Soft +{missionResult.soft} · Strategy +{missionResult.strategy} · Execution +{missionResult.execution}</p>
          <p className="text-xs text-slate-400 mt-1">Estado: {missionResult.status.toUpperCase()}</p>
          <Button variant="outline" className="mt-2" onClick={() => setMissionResult(null)}>Ok</Button>
        </div>
      )}

            <Button onClick={startOrContinuePath} disabled={completedCount >= pathNodes.length} className="w-full">
              {pathActionLabel}
            </Button>

            <Button onClick={() => completeNode(selectedNode.id)} disabled={selectedNode.status !== "available"} className="w-full" variant="secondary">
              {selectedNode.status === "completed" ? "Nodo completado" : selectedNode.status === "locked" ? "Nodo bloqueado" : "Marcar nodo como completado"}
            </Button>

            <div className="rounded-xl border border-white/10 p-4 text-sm">
              <p className="font-semibold mb-2">Prerequisitos del nodo</p>
              {prerequisites.length > 0 ? (
                <ul className="list-disc pl-4 text-slate-300 space-y-1">
                  {prerequisites.map((node) => (
                    <li key={node.id}>{node.title} ({node.status})</li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-400">Este nodo es inicio de path.</p>
              )}
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default StudyCatalog;
