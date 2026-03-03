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
    { x: 120, y: 460 }, { x: 175, y: 452 }, { x: 230, y: 446 },
    { x: 285, y: 438 }, { x: 340, y: 445 }, { x: 395, y: 452 }, { x: 430, y: 460 },
  ],
  mindset: [
    { x: 460, y: 120 }, { x: 460, y: 175 }, { x: 460, y: 230 },
    { x: 460, y: 285 }, { x: 460, y: 340 }, { x: 460, y: 395 }, { x: 460, y: 430 },
  ],
  architect: [
    { x: 800, y: 460 }, { x: 745, y: 468 }, { x: 690, y: 474 },
    { x: 635, y: 482 }, { x: 580, y: 475 }, { x: 525, y: 468 }, { x: 490, y: 460 },
  ],
  connector: [
    { x: 460, y: 800 }, { x: 460, y: 745 }, { x: 460, y: 690 },
    { x: 460, y: 635 }, { x: 460, y: 580 }, { x: 460, y: 525 }, { x: 460, y: 490 },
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
    { title: "V1 Autoconocimiento", hint: "Mapa de fortalezas.", description: "Punto de partida.", icon: Brain },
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
      status: index === 0 ? "available" : "locked" as NodeStatus,
      contentType: index % 3 === 0 ? "video" : index % 3 === 1 ? "lectura" : "prueba",
      contentUrl: index % 3 === 0 ? "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" : undefined,
    }))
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
    if (candidate.status && STATUS_VALUES.includes(candidate.status as NodeStatus)) {
      statusById.set(candidate.id, candidate.status as NodeStatus);
    }
  }

  return baseNodes.map((node) => ({
    ...node,
    status: statusById.get(node.id) ?? node.status,
  }));
};

const LINKS: LinkPath[] = BRANCHES.flatMap((branch) =>
  PATH_COORDS[branch].slice(0, -1).map((_, idx) => ({ 
    from: `${branch}-v${idx + 1}`, 
    to: `${branch}-v${idx + 2}`, 
    branch 
  }))
);

const bezierPath = (from: { x: number; y: number }, to: { x: number; y: number }) => {
  const cx = (from.x + to.x) / 2;
  const cy = (from.y + to.y) / 2;
  const bend = from.x === to.x || from.y === to.y ? 0 : 16;
  return `M ${from.x} ${from.y} Q ${cx} ${cy - bend}, ${to.x} ${to.y}`;
};

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createNodes();
    try {
      return hydrateStoredNodes(JSON.parse(raw));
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
  }, [nodes]);

  useEffect(() => {
    localStorage.setItem(RADAR_KEY, JSON.stringify(radarScore));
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

  const submitBoss = (pass: boolean) => {
    if (!bossNode) return;
    const result: BossResult = {
      tech: pass ? 10 : 4, soft: pass ? 8 : 5, strategy: pass ? 9 : 4, execution: pass ? 10 : 3,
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

  const missionContentMeta = {
    video: { title: "Contenido en video", description: "Mira el video breve del nodo y toma nota." },
    lectura: { title: "Lectura guiada", description: "Lee el material del nodo y resume la idea central." },
    prueba: { title: "Prueba práctica", description: "Resuelve la mini-prueba para validar comprensión." },
  } as const;

  return (
    <div className="min-h-screen bg-[#090b12] text-slate-100 flex flex-col">
      <style>{`
        .deep-space { background: radial-gradient(circle at 50% 45%, #101827 0%, #080b14 55%, #05070d 100%); }
        .dot-grid { background-image: radial-gradient(rgba(255,255,255,0.05) .7px, transparent .7px); background-size: 24px 24px; }
        .glass-node { backdrop-filter: blur(8px); background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); }
        .locked-node { filter: grayscale(1); opacity: .3; }
        .pulse-glow { animation: pulseGlow 2s infinite; }
        .energy-flow { stroke-dasharray: 10 20; animation: flow 3s linear infinite; }
        @keyframes flow { from { stroke-dashoffset: 60; } to { stroke-dashoffset: 0; } }
        @keyframes pulseGlow { 0%,100%{ box-shadow: 0 0 5px var(--glow); } 50% { box-shadow: 0 0 20px var(--glow); } }
      `}</style>

      <Navbar />

      <main className="flex-1 max-w-[1600px] mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_450px] gap-8">
          <section className="rounded-[2.5rem] border border-white/10 deep-space overflow-hidden relative shadow-2xl">
            <div className="p-8 border-b border-white/5 flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-black tracking-tight">Evolution Sphere</h1>
                <p className="text-xs uppercase tracking-[0.3em] text-amber-500/80 mt-1 font-bold">Mapa de Habilidades Estelar</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => setZoom(z => Math.min(2, z + 0.1))}><ZoomIn className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}><ZoomOut className="h-4 w-4" /></Button>
              </div>
            </div>

            <div 
              className="relative h-[800px] overflow-hidden cursor-grab active:cursor-grabbing"
              onMouseMove={(e) => {
                if (!dragRef.current) {
                   const rect = e.currentTarget.getBoundingClientRect();
                   setBgShift({ x: (e.clientX - rect.left - rect.width/2)/40, y: (e.clientY - rect.top - rect.height/2)/40 });
                   return;
                }
                setPan({ x: pan.x + (e.clientX - dragRef.current.x), y: pan.y + (e.clientY - dragRef.current.y) });
                dragRef.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseDown={(e) => dragRef.current = { x: e.clientX, y: e.clientY }}
              onMouseUp={() => dragRef.current = null}
            >
              <div className="dot-grid absolute inset-0 opacity-30" style={{ transform: `translate(${bgShift.x}px, ${bgShift.y}px)` }} />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: dragRef.current ? 'none' : 'transform 0.2s' }}>
                  <svg width="920" height="920" viewBox="0 0 920 920" className="overflow-visible">
                    <circle cx={CENTER.x} cy={CENTER.y} r="380" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <circle cx={CENTER.x} cy={CENTER.y} r="240" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    
                    {LINKS.map((link, i) => {
                      const from = nodeMap[link.from];
                      const to = nodeMap[link.to];
                      if (!from || !to) return null;
                      const active = highlightedPath ? link.branch === highlightedPath : true;
                      return (
                        <g key={i} opacity={active ? 1 : 0.1}>
                          <path d={bezierPath(from, to)} stroke="rgba(255,255,255,0.1)" fill="none" strokeWidth="2" />
                          {to.status !== "locked" && (
                            <path d={bezierPath(from, to)} className="energy-flow" stroke={BRANCH_META[link.branch].glow} fill="none" strokeWidth="2" />
                          )}
                        </g>
                      );
                    })}
                  </svg>

                  {nodes.map((node) => {
                    const meta = BRANCH_META[node.branch];
                    const Icon = node.icon;
                    const selected = selectedNodeId === node.id;
                    const active = highlightedPath ? node.branch === highlightedPath : true;
                    return (
                      <button
                        key={node.id}
                        onClick={() => handleNodeClick(node)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 glass-node rounded-full flex items-center justify-center transition-all
                          ${node.status === 'locked' ? 'locked-node' : 'hover:scale-125'} 
                          ${node.status === 'available' ? 'pulse-glow' : ''}`}
                        style={{
                          left: node.x, top: node.y,
                          width: node.kind === 'boss' ? 44 : 28, height: node.kind === 'boss' ? 44 : 28,
                          borderColor: selected ? meta.glow : 'rgba(255,255,255,0.1)',
                          background: node.status === 'completed' ? meta.glow : undefined,
                          color: node.status === 'completed' ? '#000' : '#fff',
                          opacity: active ? 1 : 0.1,
                          ['--glow' as string]: meta.glow
                        }}
                      >
                        {node.status === 'locked' ? <Lock className="h-3 w-3" /> : <Icon className="h-4 w-4" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <aside className="flex flex-col gap-6">
            <div className="p-6 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-md">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-amber-500" /> Rama {BRANCH_META[activeBranch].name}
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                  <span>Progreso</span>
                  <span>{pathProgress}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full transition-all duration-1000" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_META[activeBranch].glow }} />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{BRANCH_META[activeBranch].summary}</p>
              </div>
            </div>

            <div className="p-6 rounded-[2rem] border border-white/10 bg-black/40 flex-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                  <selectedNode.icon className="h-6 w-6" style={{ color: BRANCH_META[selectedNode.branch].glow }} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{selectedNode.title}</h3>
                  <p className="text-xs text-slate-400 uppercase tracking-tighter">{selectedNode.kind}</p>
                </div>
              </div>
              
              <p className="text-sm text-slate-300 mb-6">{selectedNode.description}</p>

              <div className="space-y-3">
                <Button 
                  className="w-full h-12 font-bold rounded-xl" 
                  style={{ backgroundColor: BRANCH_META[activeBranch].glow, color: '#000' }}
                  disabled={selectedNode.status === 'locked'}
                  onClick={() => selectedNode.kind === 'boss' ? setBossNode(selectedNode) : setMissionNode(selectedNode)}
                >
                  {selectedNode.status === 'completed' ? 'Repasar Misión' : 'Iniciar Desafío'}
                </Button>
                <Button variant="outline" className="w-full h-12 rounded-xl border-white/10" onClick={startOrContinuePath}>
                  Continuar Ruta
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Modales */}
      {missionNode && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-[#0d1117] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-2">{missionNode.title}</h3>
            <p className="text-slate-400 mb-6">{missionNode.description}</p>
            <div className="aspect-video bg-black rounded-2xl mb-6 overflow-hidden border border-white/5">
              {missionNode.contentType === 'video' ? (
                <video src={missionNode.contentUrl} controls className="w-full h-full" />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-10 text-center text-slate-500">
                  [Módulo de {missionNode.contentType} cargado]
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setMissionNode(null)}>Cerrar</Button>
              <Button onClick={() => { unlockNode(missionNode.id); setMissionNode(null); }}>Marcar como Completado</Button>
            </div>
          </div>
        </div>
      )}

      {bossNode && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <div className="text-center p-10">
            <Diamond className="h-16 w-16 text-amber-500 mx-auto mb-6 animate-bounce" />
            <h2 className="text-4xl font-black mb-2">BOSS CHALLENGE</h2>
            <p className="text-slate-400 mb-8 uppercase tracking-[0.4em]">{bossNode.title}</p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" onClick={() => submitBoss(true)}>Superar Reto</Button>
              <Button size="lg" variant="destructive" onClick={() => submitBoss(false)}>Fallar Reto</Button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default StudyCatalog;
