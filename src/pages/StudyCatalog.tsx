import { ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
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
  Clock,
  Flame,
  Zap,
  Info,
  X,
  BarChart3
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
  { name: string; subtitle: string; summary: string; glow: string; icon: ComponentType<{ className?: string }>; lore: string }
> = {
  hunter: {
    name: "The Hunter",
    subtitle: "Mercado & Web3",
    summary: "Legalidad, pagos internacionales y contratos.",
    glow: "#f59e0b",
    icon: Target,
    lore: "Dominio de la infraestructura legal y financiera global."
  },
  mindset: {
    name: "The Mindset",
    subtitle: "Psicología & Coach",
    summary: "Autoconocimiento y resiliencia.",
    glow: "#a855f7",
    icon: Brain,
    lore: "Fortaleza mental y sistemas de alto rendimiento personal."
  },
  architect: {
    name: "The Architect",
    subtitle: "IT & Product",
    summary: "Agilidad y fundamentos técnicos.",
    glow: "#22d3ee",
    icon: Cpu,
    lore: "Construcción de productos escalables y mentalidad técnica."
  },
  connector: {
    name: "The Connector",
    subtitle: "HR & Engagement",
    summary: "Networking y cultura remota.",
    glow: "#10b981",
    icon: MessageCircle,
    lore: "Liderazgo asíncrono y expansión de capital social."
  },
};

const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [{ x: 120, y: 460 }, { x: 175, y: 452 }, { x: 230, y: 446 }, { x: 285, y: 438 }, { x: 340, y: 445 }, { x: 395, y: 452 }, { x: 430, y: 460 }],
  mindset: [{ x: 460, y: 120 }, { x: 460, y: 175 }, { x: 460, y: 230 }, { x: 460, y: 285 }, { x: 460, y: 340 }, { x: 460, y: 395 }, { x: 460, y: 430 }],
  architect: [{ x: 800, y: 460 }, { x: 745, y: 468 }, { x: 690, y: 474 }, { x: 635, y: 482 }, { x: 580, y: 475 }, { x: 525, y: 468 }, { x: 490, y: 460 }],
  connector: [{ x: 460, y: 800 }, { x: 460, y: 745 }, { x: 460, y: 690 }, { x: 460, y: 635 }, { x: 460, y: 580 }, { x: 460, y: 525 }, { x: 460, y: 490 }],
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
    }))
  );

const LINKS: LinkPath[] = BRANCHES.flatMap((branch) =>
  PATH_COORDS[branch].slice(0, -1).map((_, idx) => ({ from: `${branch}-v${idx + 1}`, to: `${branch}-v${idx + 2}`, branch }))
);

const bezierPath = (from: { x: number; y: number }, to: { x: number; y: number }) => {
  const cx = (from.x + to.x) / 2;
  const cy = (from.y + to.y) / 2;
  const bend = from.x === to.x || from.y === to.y ? 0 : 16;
  return `M ${from.x} ${from.y} Q ${cx} ${cy - bend}, ${to.x} ${to.y}`;
};

const restoreIcons = (saved: SkillNode[]): SkillNode[] =>
  saved.map((n) => {
    const branchMeta = NODE_META[n.branch];
    const idx = n.videoNumber - 1;
    return { ...n, icon: branchMeta?.[idx]?.icon ?? Lock };
  });

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? restoreIcons(JSON.parse(raw)) : createNodes();
  });

  const [radarScore, setRadarScore] = useState<RadarScore>(() => {
    const raw = localStorage.getItem(RADAR_KEY);
    return raw ? JSON.parse(raw) : { tech: 12, soft: 9, strategy: 8, execution: 10 };
  });

  const [selectedNodeId, setSelectedNodeId] = useState("hunter-v1");
  const [selectedPath, setSelectedPath] = useState<BranchKey | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [bgShift, setBgShift] = useState({ x: 0, y: 0 });
  const [missionNode, setMissionNode] = useState<SkillNode | null>(null);
  const [bossNode, setBossNode] = useState<SkillNode | null>(null);
  const [missionResult, setMissionResult] = useState<BossResult | null>(null);
  const dragRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem(RADAR_KEY, JSON.stringify(radarScore));
  }, [radarScore]);

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const selectedNode = nodeMap[selectedNodeId] ?? nodes[0];
  const activeBranch = selectedPath ?? selectedNode.branch;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const pathNodes = nodes.filter((n) => n.branch === activeBranch).sort((a, b) => a.videoNumber - b.videoNumber);
  const completedCount = pathNodes.filter((n) => n.status === "completed").length;
  const nextAvailableNode = pathNodes.find((n) => n.status === "available") ?? null;
  const pathProgress = Math.round((completedCount / Math.max(pathNodes.length, 1)) * 100);

  const unlockNode = (nodeId: string) => {
    setNodes((prev) => {
      const node = prev.find((n) => n.id === nodeId);
      if (!node) return prev;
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
    if (node.kind === "boss") { setBossNode(node); return; }
    if (node.status === "available") setMissionNode(node);
  };

  const handleMissionComplete = () => {
    if (!missionNode) return;
    unlockNode(missionNode.id);
    setMissionNode(null);
  };

  const submitBoss = (pass: boolean) => {
    if (!bossNode) return;
    const result: BossResult = {
      tech: pass ? 10 : 4, soft: pass ? 8 : 5, strategy: pass ? 9 : 4, execution: pass ? 10 : 3,
      status: pass ? "pass" : "fail",
    };
    setMissionResult(result);
    if (pass && bossNode.status === "available") unlockNode(bossNode.id);
    setBossNode(null);
  };

  const missionContentMeta = {
    video: { title: "Contenido en video", description: "Mira el video breve y toma nota." },
    lectura: { title: "Lectura guiada", description: "Lee el material y resume la idea." },
    prueba: { title: "Prueba práctica", description: "Resuelve la mini-prueba técnica." },
  } as const;

  return (
    <div className="min-h-screen bg-[#090b12] text-slate-100 flex flex-col">
      <style>{`
        .deep-space { background: radial-gradient(circle at 50% 45%, #101827 0%, #080b14 55%, #05070d 100%); }
        .dot-grid { background-image: radial-gradient(rgba(255,255,255,0.10) .7px, transparent .7px); background-size: 24px 24px; }
        .glass-node { backdrop-filter: blur(9px); background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.18); }
        .locked-node { filter: grayscale(1); opacity: .4; }
        .pulse-glow { animation: pulseGlow 1.6s infinite ease-in-out; }
        @keyframes pulseGlow { 0%,100%{ box-shadow: 0 0 10px var(--glow); } 50% { box-shadow: 0 0 25px var(--glow); } }
      `}</style>

      <Navbar />

      <main className="flex-1 max-w-[1800px] mx-auto w-full px-4 lg:px-10 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_520px] gap-6">
          <section className="rounded-[2rem] border border-white/10 deep-space overflow-hidden relative">
            <div className="p-6 border-b border-white/10 flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-extrabold">Árbol de Progreso</h1>
                <p className="text-[10px] tracking-[0.2em] text-slate-400 mt-2 uppercase">Infraestructura de Carrera</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={() => setZoom(z => Math.min(1.8, z + 0.1))}><ZoomIn className="h-4 w-4" /></Button>
                <Button variant="ghost" onClick={() => setZoom(z => Math.max(0.7, z - 0.1))}><ZoomOut className="h-4 w-4" /></Button>
              </div>
            </div>

            <div 
              className="relative overflow-hidden h-[800px]"
              onMouseDown={(e) => { dragRef.current = { x: e.clientX, y: e.clientY }; }}
              onMouseMove={(e) => {
                if (!dragRef.current) return;
                setPan(p => ({ x: p.x + (e.clientX - dragRef.current!.x), y: p.y + (e.clientY - dragRef.current!.y) }));
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseUp={() => { dragRef.current = null; }}
            >
              <div className="dot-grid absolute inset-0" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[920px] h-[920px]" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "50% 50%" }}>
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 920 920">
                    {LINKS.map((link) => {
                      const from = nodeMap[link.from]; const to = nodeMap[link.to];
                      if (!from || !to) return null;
                      return <path key={`${link.from}-${link.to}`} d={bezierPath(from, to)} stroke="rgba(148,163,184,0.2)" strokeWidth="2" fill="none" />;
                    })}
                  </svg>

                  {nodes.map((node) => {
                    const meta = BRANCH_META[node.branch]; const Icon = node.icon;
                    const isBoss = node.kind === "boss";
                    return (
                      <button
                        key={node.id}
                        onClick={() => handleNodeClick(node)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 glass-node flex items-center justify-center transition-all ${node.status === "locked" ? "locked-node" : ""} ${node.status === "available" ? "pulse-glow" : ""}`}
                        style={{
                          left: node.x, top: node.y, width: isBoss ? 44 : 28, height: isBoss ? 44 : 28,
                          borderColor: meta.glow, color: node.status === "completed" ? "#000" : "#fff",
                          background: node.status === "completed" ? meta.glow : "rgba(255,255,255,0.05)",
                          ["--glow" as any]: meta.glow
                        }}
                      >
                        {node.status === "locked" ? <Lock className="h-3 w-3" /> : <Icon className="h-4 w-4" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-6">
            <header>
              <p className="text-[11px] tracking-[0.4em] text-slate-500 uppercase font-bold">Path Selection</p>
              <h2 className="text-3xl font-black mt-2">The {BRANCH_META[activeBranch].name}</h2>
            </header>

            <div className="grid grid-cols-2 gap-3">
              {BRANCHES.map(b => (
                <button key={b} onClick={() => setSelectedPath(b)} className={`p-4 rounded-2xl border transition ${activeBranch === b ? "bg-white/10" : "bg-transparent border-white/5"}`} style={{ borderColor: activeBranch === b ? BRANCH_META[b].glow : "" }}>
                  <p className="text-xs font-bold uppercase">{BRANCH_META[b].name}</p>
                </button>
              ))}
            </div>

            <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
              <h4 className="text-sm font-bold flex items-center gap-2"><Zap className="h-4 w-4 text-yellow-400"/> {selectedNode.title}</h4>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">{selectedNode.description}</p>
            </div>

            <div className="pt-4">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">Progreso</span>
                <span style={{ color: BRANCH_META[activeBranch].glow }}>{pathProgress}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full transition-all duration-700" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_META[activeBranch].glow }} />
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <Button onClick={() => nextAvailableNode && handleNodeClick(nextAvailableNode)} disabled={!nextAvailableNode} className="w-full h-12 rounded-xl font-bold" style={{ backgroundColor: BRANCH_META[activeBranch].glow, color: "#000" }}>
                Continuar Misión
              </Button>
              <Button variant="outline" onClick={() => handleNodeClick(selectedNode)} className="w-full h-12 rounded-xl border-white/10">
                Ver Detalles Nodo
              </Button>
            </div>
          </aside>
        </div>
      </main>

      {/* MODALES DE INTERACCIÓN */}
      {missionNode && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-4xl rounded-[2.5rem] border border-white/10 bg-[#0b0f18] p-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-3xl font-black uppercase italic">{missionNode.title}</h3>
                <p className="text-slate-400 mt-2">{missionNode.description}</p>
              </div>
              <button onClick={() => setMissionNode(null)} className="p-2 hover:bg-white/5 rounded-full"><X /></button>
            </div>
            
            <div className="bg-white/5 rounded-3xl p-8 border border-white/5">
              <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-4">{missionContentMeta[missionNode.contentType ?? "lectura"].title}</p>
              <p className="text-lg text-slate-200">{missionContentMeta[missionNode.contentType ?? "lectura"].description}</p>
              <div className="mt-8 aspect-video bg-black rounded-2xl border border-white/10 flex items-center justify-center">
                {missionNode.contentType === "video" ? <PlayCircle className="h-12 w-12 text-white/20" /> : <Layers className="h-12 w-12 text-white/20" />}
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-4">
              <Button variant="ghost" onClick={() => setMissionNode(null)}>Cancelar</Button>
              <Button onClick={handleMissionComplete} style={{ backgroundColor: BRANCH_META[missionNode.branch].glow, color: "#000" }}>Completar y Desbloquear</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-6">
          <div className="w-full max-w-2xl rounded-[3rem] border border-violet-500/30 bg-[#0b0f18] p-12 text-center">
            <Diamond className="h-16 w-16 mx-auto mb-6 text-violet-400 animate-pulse" />
            <h3 className="text-4xl font-black uppercase italic italic">Boss Room: {bossNode.title}</h3>
            <p className="text-slate-400 mt-4 text-lg">Esta es la evaluación final de la ruta. Debes demostrar dominio total de los conceptos previos.</p>
            
            <div className="mt-10 grid grid-cols-2 gap-4">
              <Button onClick={() => submitBoss(true)} className="h-16 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold">Superar Desafío</Button>
              <Button onClick={() => submitBoss(false)} variant="outline" className="h-16 rounded-2xl border-white/10">Fallar Misión</Button>
            </div>
          </div>
        </div>
      )}

      {missionResult && (
        <div className="fixed bottom-10 right-10 z-[60] bg-emerald-500 text-black p-6 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-10">
          <p className="font-black uppercase tracking-tighter text-xl">Misión Completada</p>
          <p className="text-sm font-bold opacity-80">Has desbloqueado el siguiente nodo de la infraestructura.</p>
          <Button variant="secondary" size="sm" className="mt-4 bg-black text-white border-none" onClick={() => setMissionResult(null)}>Entendido</Button>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default StudyCatalog;
