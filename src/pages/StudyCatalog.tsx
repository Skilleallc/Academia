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

// --- TYPES ---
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

// --- CONSTANTS ---
const CENTER = { x: 460, y: 460 };
const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const STORAGE_KEY = "skillea-progress-v3";
const RADAR_KEY = "skillea-radar-v3";

const BRANCH_STYLES: Record<BranchKey, { glow: string }> = {
  hunter: { glow: "#22d3ee" },
  mindset: { glow: "#a855f7" },
  architect: { glow: "#10b981" },
  connector: { glow: "#f59e0b" },
};

const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [{ x: 110, y: 460 }, { x: 165, y: 460 }, { x: 220, y: 460 }, { x: 275, y: 460 }, { x: 330, y: 460 }, { x: 385, y: 460 }, { x: 430, y: 460 }],
  mindset: [{ x: 460, y: 110 }, { x: 460, y: 165 }, { x: 460, y: 220 }, { x: 460, y: 275 }, { x: 460, y: 330 }, { x: 460, y: 385 }, { x: 460, y: 430 }],
  architect: [{ x: 810, y: 460 }, { x: 755, y: 460 }, { x: 700, y: 460 }, { x: 645, y: 460 }, { x: 590, y: 460 }, { x: 535, y: 460 }, { x: 490, y: 460 }],
  connector: [{ x: 460, y: 810 }, { x: 460, y: 755 }, { x: 460, y: 700 }, { x: 460, y: 645 }, { x: 460, y: 590 }, { x: 460, y: 535 }, { x: 460, y: 490 }],
};

const NODE_META: Record<BranchKey, Array<{ title: string; hint: string; description: string; icon: any }>> = {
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

// --- UTILS ---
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
    }))
  );

const LINKS: LinkPath[] = BRANCHES.flatMap((branch) =>
  PATH_COORDS[branch].slice(0, -1).map((_, idx) => ({ from: `${branch}-v${idx + 1}`, to: `${branch}-v${idx + 2}`, branch }))
);

const bezierPath = (from: { x: number; y: number }, to: { x: number; y: number }) => {
  const cx = (from.x + to.x) / 2;
  const cy = (from.y + to.y) / 2;
  const bend = from.x === to.x || from.y === to.y ? 0 : 14;
  return `M ${from.x} ${from.y} Q ${cx} ${cy - bend}, ${to.x} ${to.y}`;
};

const postProgressToAws = async (payload: unknown) => {
  const endpoint = import.meta.env.VITE_SKILLTREE_PROGRESS_ENDPOINT;
  if (!endpoint) return;
  try {
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    console.warn("Modo local activo", e);
  }
};

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : createNodes();
  });

  const [radarScore, setRadarScore] = useState<RadarScore>(() => {
    const raw = localStorage.getItem(RADAR_KEY);
    return raw ? JSON.parse(raw) : { tech: 12, soft: 9, strategy: 8, execution: 10 };
  });

  const [selectedNodeId, setSelectedNodeId] = useState("hunter-v1");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [videoNode, setVideoNode] = useState<SkillNode | null>(null);
  const [bossNode, setBossNode] = useState<SkillNode | null>(null);
  const [missionResult, setMissionResult] = useState<BossResult | null>(null);
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
    postProgressToAws({ type: "nodes", data: nodes });
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem(RADAR_KEY, JSON.stringify(radarScore));
    postProgressToAws({ type: "radar", data: radarScore });
  }, [radarScore]);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const selectedNode = nodeMap[selectedNodeId] ?? nodes[0];
  const activeBranch = selectedNode.branch;
  const pathNodes = nodes.filter((n) => n.branch === activeBranch).sort((a, b) => a.videoNumber - b.videoNumber);
  const completedCount = pathNodes.filter((n) => n.status === "completed").length;
  const pathProgress = Math.round((completedCount / pathNodes.length) * 100);
  const nextAvailableNode = pathNodes.find((n) => n.status === "available") ?? null;

  const unlockNode = (nodeId: string) => {
    setNodes((prev) => {
      const current = prev.find((n) => n.id === nodeId);
      if (!current) return prev;
      const unlocks = new Set(current.unlocks ?? []);
      return prev.map((n) => {
        if (n.id === nodeId) return { ...n, status: "completed" as NodeStatus };
        if (unlocks.has(n.id) && n.status === "locked") return { ...n, status: "available" as NodeStatus };
        return n;
      });
    });
  };

  const handleNodeClick = (node: SkillNode) => {
    setSelectedNodeId(node.id);
    if (node.status === "available") {
      node.kind === "boss" ? setBossNode(node) : setVideoNode(node);
    }
  };

  const submitBoss = (pass: boolean) => {
    if (!bossNode) return;
    const result: BossResult = {
      tech: pass ? 10 : 4, soft: pass ? 8 : 5, strategy: pass ? 9 : 4, execution: pass ? 10 : 3,
      status: pass ? "pass" : "fail",
    };
    setMissionResult(result);
    if (pass) {
      setRadarScore(prev => ({
        tech: prev.tech + result.tech,
        soft: prev.soft + result.soft,
        strategy: prev.strategy + result.strategy,
        execution: prev.execution + result.execution
      }));
      unlockNode(bossNode.id);
    }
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
        .dot-grid { background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px); background-size: 30px 30px; }
        .pulse-glow { animation: pulseGlow 2s infinite ease-in-out; }
        .energy-flow { stroke-dasharray: 8 16; animation: flow 2.5s linear infinite; }
        @keyframes flow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
        @keyframes pulseGlow { 0%,100%{ box-shadow: 0 0 10px var(--glow); } 50% { box-shadow: 0 0 25px var(--glow); } }
      `}</style>

      <Navbar />

      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6">
          <section className="rounded-[2.5rem] border border-white/10 deep-space overflow-hidden relative h-[850px]">
            {/* TITULO Y HUD */}
            <div className="absolute top-6 left-6 z-10">
              <h1 className="text-3xl font-black">Evolution Sphere</h1>
              <p className="text-[10px] tracking-[0.3em] text-slate-500 uppercase">Interactive SkillTree</p>
            </div>

            {/* RADAR CHART HUD */}
            <div className="absolute top-6 right-6 z-30 w-44 h-44 glass-node rounded-2xl p-4 bg-black/40 backdrop-blur-md border border-white/10">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "#94a3b8", fontSize: 10 }} />
                  <Radar dataKey="value" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* MAPA INTERACTIVO */}
            <div 
              className="absolute inset-0 dot-grid cursor-grab active:cursor-grabbing"
              onMouseDown={(e) => dragRef.current = { x: e.clientX, y: e.clientY }}
              onMouseMove={(e) => {
                if (!dragRef.current) return;
                setPan(p => ({ x: p.x + (e.clientX - dragRef.current!.x), y: p.y + (e.clientY - dragRef.current!.y) }));
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseUp={() => dragRef.current = null}
            >
              <div className="relative w-full h-full flex items-center justify-center" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: 'center' }}>
                <svg className="absolute w-[920px] h-[920px]" viewBox="0 0 920 920">
                  <circle cx={CENTER.x} cy={CENTER.y} r="360" fill="none" stroke="rgba(255,255,255,0.05)" />
                  {LINKS.map(link => {
                    const from = nodeMap[link.from];
                    const to = nodeMap[link.to];
                    if (!from || !to) return null;
                    const d = bezierPath(from, to);
                    return (
                      <g key={`${link.from}-${link.to}`}>
                        <path d={d} stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                        {to.status !== "locked" && <path d={d} className="energy-flow" stroke={BRANCH_STYLES[link.branch].glow} strokeWidth="2" fill="none" />}
                      </g>
                    );
                  })}
                </svg>

                {nodes.map(node => {
                  const style = BRANCH_STYLES[node.branch];
                  const Icon = node.icon;
                  const isAvailable = node.status === "available";
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleNodeClick(node)}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all 
                        ${node.status === 'locked' ? 'opacity-30 grayscale' : 'opacity-100 hover:scale-110'} 
                        ${isAvailable ? 'pulse-glow z-20' : 'z-10'}`}
                      style={{ 
                        left: node.x, top: node.y, 
                        width: node.kind === 'boss' ? 48 : 26, height: node.kind === 'boss' ? 48 : 26,
                        background: node.status === 'completed' ? style.glow : '#1e293b',
                        borderRadius: node.kind === 'boss' ? '20%' : '50%',
                        border: `2px solid ${style.glow}`,
                        color: node.status === 'completed' ? '#000' : '#fff',
                        ["--glow" as any]: style.glow
                      }}
                    >
                      {node.status === 'locked' ? <Lock size={12}/> : node.kind === 'boss' ? <Skull size={22}/> : <Icon size={12}/>}
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* CONTROLES ZOOM */}
            <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-20">
              <button onClick={() => setZoom(z => Math.min(1.8, z + 0.1))} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10"><ZoomIn size={18}/></button>
              <button onClick={() => setZoom(z => Math.max(0.6, z - 0.1))} className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10"><ZoomOut size={18}/></button>
            </div>
          </section>

          {/* SIDEBAR DETALLES */}
          <aside className="flex flex-col gap-6">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8">
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Node Details</h2>
              <h3 className="text-2xl font-black mb-2">{selectedNode.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{selectedNode.description}</p>
              
              <div className="bg-black/20 rounded-2xl p-6 border border-white/5 space-y-4">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500 uppercase">Branch Progress</span>
                  <span style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full transition-all duration-500" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }} />
                </div>
              </div>

              <Button 
                className="w-full mt-8 h-14 rounded-2xl text-lg font-bold"
                disabled={!nextAvailableNode}
                onClick={() => nextAvailableNode && handleNodeClick(nextAvailableNode)}
              >
                {completedCount === 0 ? "Start Journey" : "Continue Path"}
              </Button>
            </div>
          </aside>
        </div>
      </main>

      {/* MODALES */}
      {videoNode && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="w-full max-w-4xl bg-[#0b0f18] rounded-[2.5rem] p-8 border border-white/20">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{videoNode.title}</h3>
              <button onClick={() => setVideoNode(null)} className="text-slate-500 hover:text-white">✕</button>
            </div>
            <video src={videoNode.videoUrl} controls autoPlay onEnded={() => { unlockNode(videoNode.id); setVideoNode(null); }} className="w-full rounded-2xl shadow-2xl" />
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Close</Button>
              <Button onClick={() => { unlockNode(videoNode.id); setVideoNode(null); }}>Complete Node</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 text-center">
          <div className="bg-[#111] border border-white/10 p-10 rounded-[3rem] max-w-md w-full">
            <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-red-500/20">
              <Skull className="text-red-500" size={44} />
            </div>
            <h3 className="text-3xl font-black">BOSS CHALLENGE</h3>
            <p className="text-slate-400 mt-4 mb-10">Prove your mastery in the {activeBranch} branch to update your global radar profile.</p>
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => submitBoss(true)} className="h-12">PASS</Button>
              <Button variant="outline" onClick={() => submitBoss(false)} className="h-12">FAIL</Button>
            </div>
          </div>
        </div>
      )}

      {missionResult && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-emerald-500 text-black px-8 py-4 rounded-full font-bold shadow-2xl animate-in slide-in-from-bottom-5">
          ✨ MISSION COMPLETE: RADAR UPDATED
          <button className="ml-4 underline font-black" onClick={() => setMissionResult(null)}>OK</button>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default StudyCatalog;
