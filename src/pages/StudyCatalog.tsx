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
  const [bgShift, setBgShift] = useState({ x: 0, y: 0 });
  const [videoNode, setVideoNode] = useState<SkillNode | null>(null);
  const [bossNode, setBossNode] = useState<SkillNode | null>(null);
  const [missionResult, setMissionResult] = useState<BossResult | null>(null);
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem(RADAR_KEY, JSON.stringify(radarScore));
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
      if (!current || current.status !== "available") return prev;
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
    if (node.kind === "boss" && node.status !== "locked") {
      setBossNode(node);
    } else if (node.status === "available") {
      setVideoNode(node);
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
        .dot-grid { background-image: radial-gradient(rgba(255,255,255,0.1) 0.8px, transparent 0.8px); background-size: 24px 24px; }
        .glass-node { backdrop-filter: blur(8px); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); }
        .pulse-glow { animation: pulseGlow 2s infinite ease-in-out; }
        .energy-flow { stroke-dasharray: 8 16; animation: flow 2.5s linear infinite; }
        @keyframes flow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
        @keyframes pulseGlow { 0%,100%{ box-shadow: 0 0 10px var(--glow); } 50% { box-shadow: 0 0 25px var(--glow); } }
      `}</style>

      <Navbar />

      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_460px] gap-6">
          
          <section className="rounded-[2.5rem] border border-white/10 deep-space overflow-hidden relative h-[880px]">
            {/* MINI RADAR HUD */}
            <div className="absolute top-6 right-6 z-30 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-3 w-44 h-44">
              <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2">Profile Radar</p>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,.15)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "#94a3b8", fontSize: 9 }} />
                  <Radar dataKey="value" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-8 relative z-10">
              <h1 className="text-3xl font-black">Evolution Sphere</h1>
              <p className="text-[10px] tracking-[0.2em] text-slate-500 mt-1 uppercase">System Core • Interactive Atlas</p>
              <div className="mt-4 flex gap-2">
                 <button onClick={() => setZoom(z => Math.min(1.8, z + 0.1))} className="p-2 glass-node rounded-lg hover:bg-white/10"><ZoomIn size={16}/></button>
                 <button onClick={() => setZoom(z => Math.max(0.6, z - 0.1))} className="p-2 glass-node rounded-lg hover:bg-white/10"><ZoomOut size={16}/></button>
              </div>
            </div>

            <div 
              className="absolute inset-0 dot-grid cursor-grab active:cursor-grabbing"
              onMouseDown={(e) => { dragRef.current = { x: e.clientX, y: e.clientY }; }}
              onMouseMove={(e) => {
                if (!dragRef.current) return;
                setPan(p => ({ x: p.x + (e.clientX - dragRef.current!.x), y: p.y + (e.clientY - dragRef.current!.y) }));
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseUp={() => { dragRef.current = null; }}
              onMouseLeave={() => { dragRef.current = null; }}
            >
              <div className="relative w-full h-full flex items-center justify-center" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: 'transform 0.1s ease-out' }}>
                <svg className="absolute w-[920px] h-[920px]" viewBox="0 0 920 920">
                  <circle cx={CENTER.x} cy={CENTER.y} r="360" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.05)" />
                  {LINKS.map(link => {
                    const from = nodeMap[link.from];
                    const to = nodeMap[link.to];
                    if (!from || !to) return null;
                    const d = bezierPath(from, to);
                    return (
                      <g key={`${link.from}-${link.to}`}>
                        <path d={d} stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none" />
                        {to.status !== "locked" && (
                          <path d={d} className="energy-flow" stroke={BRANCH_STYLES[link.branch].glow} strokeWidth="2" fill="none" />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {nodes.map(node => {
                  const style = BRANCH_STYLES[node.branch];
                  const Icon = node.icon;
                  const isBoss = node.kind === "boss";
                  return (
                    <button
                      key={node.id}
                      onClick={() => handleNodeClick(node)}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 glass-node flex items-center justify-center transition-all duration-300
                        ${node.status === 'locked' ? 'opacity-30 grayscale' : 'opacity-100 hover:scale-110'}
                        ${node.status === 'available' ? 'pulse-glow z-20' : 'z-10'}`}
                      style={{
                        left: node.x, top: node.y,
                        width: isBoss ? 48 : 28, height: isBoss ? 48 : 28,
                        borderColor: style.glow,
                        background: node.status === 'completed' ? style.glow : undefined,
                        color: node.status === 'completed' ? '#000' : '#fff',
                        clipPath: isBoss ? "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" : "none",
                        borderRadius: isBoss ? '0' : '50%',
                        ["--glow" as any]: style.glow
                      }}
                    >
                      {node.status === 'locked' ? <Lock size={12}/> : isBoss ? <Skull size={20}/> : <Icon size={14}/>}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <aside className="flex flex-col gap-6">
            <div className="glass-node rounded-[2rem] p-8 space-y-6">
              <h2 className="text-sm font-bold tracking-[0.2em] text-slate-500 uppercase">Mission Brief</h2>
              <div>
                <h3 className="text-2xl font-black">{selectedNode.title}</h3>
                <p className="text-slate-400 mt-2 text-sm leading-relaxed">{selectedNode.description}</p>
                <div className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Hint</p>
                  <p className="text-xs text-slate-300 italic">"{selectedNode.hint}"</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500 uppercase">Path Progress</span>
                  <span style={{ color: BRANCH_STYLES[activeBranch].glow }}>{pathProgress}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-500" 
                    style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[activeBranch].glow }}
                  />
                </div>
              </div>

              <Button 
                onClick={handleStartOrContinue} 
                disabled={!nextAvailableNode} 
                className="w-full h-14 rounded-2xl text-lg font-bold"
              >
                {completedCount === 0 ? "Start Path" : "Continue Mission"}
              </Button>
            </div>

            <div className="glass-node rounded-[2rem] p-6 text-center">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Status</p>
              <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase">
                {selectedNode.status}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* MODALS */}
      {videoNode && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="w-full max-w-4xl glass-node rounded-[2.5rem] p-8 overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">{videoNode.title}</h3>
              <button onClick={() => setVideoNode(null)} className="text-slate-500 hover:text-white">✕</button>
            </div>
            <video src={videoNode.videoUrl} controls autoPlay onEnded={handleVideoEnded} className="w-full rounded-2xl border border-white/10 shadow-2xl" />
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setVideoNode(null)}>Exit</Button>
              <Button onClick={handleVideoEnded}>Complete & Unlock</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6">
          <div className="max-w-md w-full glass-node rounded-[2.5rem] p-10 text-center border-t-4" style={{ borderColor: BRANCH_STYLES[bossNode.branch].glow }}>
            <div className="w-20 h-20 mx-auto bg-white/5 rounded-3xl flex items-center justify-center mb-6 border border-white/10">
              <Skull size={40} className="text-red-500" />
            </div>
            <h3 className="text-3xl font-black mb-2">BOSS ROOM</h3>
            <p className="text-slate-400 text-sm mb-8">This is a high-stakes simulation. Prove your skills in <strong>{bossNode.branch}</strong> to expand your radar.</p>
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => submitBoss(true)} className="h-12">PASS MISSION</Button>
              <Button variant="secondary" onClick={() => submitBoss(false)} className="h-12">FAIL</Button>
            </div>
          </div>
        </div>
      )}

      {missionResult && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-5">
          <div className="glass-node px-8 py-4 rounded-full border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-bold flex items-center gap-4">
            <span>✨ MISSION COMPLETE: RADAR UPDATED</span>
            <button onClick={() => setMissionResult(null)} className="text-white hover:opacity-50">✕</button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default StudyCatalog;
