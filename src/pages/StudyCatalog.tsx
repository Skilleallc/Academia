import { ComponentType, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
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
type NodeKind = "lesson" | "boss";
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
};

type LinkPath = {
  from: string;
  to: string;
  branch: BranchKey;
};

type BranchMeta = {
  name: string;
  subtitle: string;
  glow: string;
  text: string;
  icon: ComponentType<{ className?: string }>;
};

const BRANCH_STYLES: Record<BranchKey, BranchMeta> = {
  hunter: { name: "Hunter", subtitle: "Market/Crypto", glow: "#22d3ee", text: "text-cyan-300", icon: Globe },
  mindset: { name: "Mindset", subtitle: "Psychology", glow: "#a855f7", text: "text-violet-300", icon: Brain },
  architect: { name: "Architect", subtitle: "IT/Product", glow: "#10b981", text: "text-emerald-300", icon: Cpu },
  connector: { name: "Connector", subtitle: "HR/Engagement", glow: "#f59e0b", text: "text-amber-300", icon: MessageCircle },
};

const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [
    { x: 120, y: 460 },
    { x: 170, y: 460 },
    { x: 220, y: 460 },
    { x: 270, y: 460 },
    { x: 320, y: 460 },
    { x: 370, y: 460 },
    { x: 420, y: 460 },
  ],
  mindset: [
    { x: 460, y: 120 },
    { x: 460, y: 170 },
    { x: 460, y: 220 },
    { x: 460, y: 270 },
    { x: 460, y: 320 },
    { x: 460, y: 370 },
    { x: 460, y: 420 },
  ],
  architect: [
    { x: 800, y: 460 },
    { x: 750, y: 460 },
    { x: 700, y: 460 },
    { x: 650, y: 460 },
    { x: 600, y: 460 },
    { x: 550, y: 460 },
    { x: 500, y: 460 },
  ],
  connector: [
    { x: 460, y: 800 },
    { x: 460, y: 750 },
    { x: 460, y: 700 },
    { x: 460, y: 650 },
    { x: 460, y: 600 },
    { x: 460, y: 550 },
    { x: 460, y: 500 },
  ],
};

const NODE_META: Record<BranchKey, Array<{ title: string; hint: string; description: string; icon: ComponentType<{ className?: string }> }>> = {
  hunter: [
    { title: "V1 · Radar Macro", hint: "Contexto macro y liquidez base.", description: "Inicio del path Hunter.", icon: Globe },
    { title: "V2 · Sesgo y Estructura", hint: "Detectar dirección y narrativa.", description: "Valida sesgo antes de ejecutar.", icon: Coins },
    { title: "V3 · Setup", hint: "Patrones de confirmación de entrada.", description: "Filtra setups de alta probabilidad.", icon: Target },
    { title: "V4 · Risk", hint: "Riesgo fijo e invalidación.", description: "Controla exposición y pérdidas.", icon: Layers },
    { title: "V5 · Ejecución", hint: "Timing y gestión activa.", description: "Optimiza entrada/salida.", icon: PlayCircle },
    { title: "V6 · Review", hint: "Métricas y journaling.", description: "Cierra ciclo de mejora.", icon: Heart },
    { title: "Boss Test · Hunter", hint: "Test integral de mercado.", description: "Super nodo de validación Hunter.", icon: Trophy },
  ],
  mindset: [
    { title: "V1 · Autogestión", hint: "Hábitos base de enfoque.", description: "Inicio del path Mindset.", icon: Brain },
    { title: "V2 · Atención", hint: "Bloques profundos de estudio.", description: "Reduce distracciones.", icon: Heart },
    { title: "V3 · Resiliencia", hint: "Responder al error con método.", description: "Entrena constancia.", icon: Layers },
    { title: "V4 · Energía", hint: "Ritmos de alto rendimiento.", description: "Administra energía cognitiva.", icon: PlayCircle },
    { title: "V5 · Identidad", hint: "Narrativa interna potente.", description: "Fortalece mentalidad de crecimiento.", icon: Target },
    { title: "V6 · Decisión", hint: "Elegir bajo presión.", description: "Mejora criterio en situaciones complejas.", icon: Users },
    { title: "Boss Test · Mindset", hint: "Caso final de presión y claridad.", description: "Super nodo de validación Mindset.", icon: Trophy },
  ],
  architect: [
    { title: "V1 · Product Scope", hint: "Problema y valor principal.", description: "Inicio del path Architect.", icon: Cpu },
    { title: "V2 · Discovery", hint: "Investigación de usuario y fricción.", description: "Define hipótesis claras.", icon: Layers },
    { title: "V3 · Diseño técnico", hint: "Modelado por capas.", description: "Estructura solución escalable.", icon: Target },
    { title: "V4 · Priorización", hint: "Roadmap de impacto.", description: "Ordena esfuerzo vs valor.", icon: PlayCircle },
    { title: "V5 · Entrega", hint: "Iterar rápido con calidad.", description: "Entrega incremental con control.", icon: Coins },
    { title: "V6 · Observabilidad", hint: "Métricas y señales de salud.", description: "Mide comportamiento del producto.", icon: Heart },
    { title: "Boss Test · Architect", hint: "Reto técnico + negocio.", description: "Super nodo de validación Architect.", icon: Trophy },
  ],
  connector: [
    { title: "V1 · Comunicación", hint: "Escucha y claridad.", description: "Inicio del path Connector.", icon: MessageCircle },
    { title: "V2 · Feedback", hint: "Loops de mejora continua.", description: "Crea cultura de aprendizaje.", icon: Users },
    { title: "V3 · Facilitación", hint: "Alinear conversaciones clave.", description: "Conduce sesiones de decisión.", icon: Target },
    { title: "V4 · Engagement", hint: "Rituales de equipo efectivos.", description: "Incrementa compromiso.", icon: Heart },
    { title: "V5 · Stakeholders", hint: "Mapeo de influencia.", description: "Gestiona expectativas cruzadas.", icon: Layers },
    { title: "V6 · Negociación", hint: "Acuerdos sostenibles.", description: "Conecta intereses en conflicto.", icon: Coins },
    { title: "Boss Test · Connector", hint: "Simulación integral de liderazgo.", description: "Super nodo de validación Connector.", icon: Trophy },
  ],
};

const BRANCH_ORDER: BranchKey[] = ["hunter", "mindset", "architect", "connector"];

const createInitialNodes = (): SkillNode[] =>
  BRANCH_ORDER.flatMap((branch) =>
    PATH_COORDS[branch].map((point, index) => {
      const meta = NODE_META[branch][index];
      const nextId = index < 6 ? `${branch}-v${index + 2}` : undefined;

      return {
        id: `${branch}-v${index + 1}`,
        title: meta.title,
        videoNumber: index + 1,
        description: meta.description,
        hint: meta.hint,
        branch,
        kind: index === 6 ? "boss" : "lesson",
        icon: meta.icon,
        x: point.x,
        y: point.y,
        unlocks: nextId ? [nextId] : undefined,
        status: index === 0 ? "available" : "locked",
      };
    }),
  );

const LINKS: LinkPath[] = BRANCH_ORDER.flatMap((branch) =>
  PATH_COORDS[branch].slice(0, -1).map((_, idx) => ({
    from: `${branch}-v${idx + 1}`,
    to: `${branch}-v${idx + 2}`,
    branch,
  })),
);

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(createInitialNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string>("hunter-v1");
  const [selectedPath, setSelectedPath] = useState<BranchKey | null>(null);
  const [zoom, setZoom] = useState(1);
  const sphereCenter = { x: 460, y: 460 };
  const [hasInteractedMap, setHasInteractedMap] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const selectedNode = nodeMap[selectedNodeId] ?? nodes[0];

  const predecessorMap = useMemo(() => {
    const map = new Map<string, string[]>();
    LINKS.forEach((l) => {
      map.set(l.to, [...(map.get(l.to) ?? []), l.from]);
    });
    return map;
  }, []);

  const highlightedPath = hasInteractedMap ? selectedPath ?? selectedNode.branch : null;
  const pathNodes = nodes.filter((n) => n.branch === selectedNode.branch).sort((a, b) => a.videoNumber - b.videoNumber);
  const completedCount = pathNodes.filter((n) => n.status === "completed").length;
  const pathProgress = Math.round((completedCount / pathNodes.length) * 100);
  const nextAvailableNode = pathNodes.find((n) => n.status === "available") ?? null;

  const prerequisites = (predecessorMap.get(selectedNode.id) ?? []).map((id) => nodeMap[id]).filter(Boolean);

  const completeNode = (nodeId: string) => {
    setNodes((prev) => {
      const node = prev.find((n) => n.id === nodeId);
      if (!node || node.status !== "available") return prev;

      const unlockSet = new Set(node.unlocks ?? []);

      return prev.map((n) => {
        if (n.id === nodeId) return { ...n, status: "completed" as NodeStatus };
        if (unlockSet.has(n.id) && n.status === "locked") return { ...n, status: "available" as NodeStatus };
        return n;
      });
    });
  };

  const startOrContinuePath = () => {
    if (!nextAvailableNode) return;
    setSelectedNodeId(nextAvailableNode.id);
    setSelectedPath(nextAvailableNode.branch);
    setHasInteractedMap(true);
  };

  const pathActionLabel = completedCount === 0 ? "Empezar path" : completedCount >= pathNodes.length ? "Path completado" : "Continuar path";

  return (
    <div className="min-h-screen bg-[#070708] text-slate-100 flex flex-col">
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

            <div className="overflow-auto">
              <div className="min-w-[980px] h-[920px] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-[920px] h-[920px]" style={{ transform: `scale(${zoom})`, transformOrigin: "50% 50%" }}>
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 920 920" fill="none">
                      <defs>
                        <radialGradient id="sphere-bg" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#0f1730" stopOpacity="0.9" />
                          <stop offset="70%" stopColor="#0c1328" stopOpacity="0.75" />
                          <stop offset="100%" stopColor="#090d1c" stopOpacity="0.95" />
                        </radialGradient>
                      </defs>
                      <circle cx={sphereCenter.x} cy={sphereCenter.y} r="360" fill="url(#sphere-bg)" stroke="rgba(109,165,255,0.25)" strokeWidth="1.2" />
                      <circle cx={sphereCenter.x} cy={sphereCenter.y} r="260" stroke="rgba(109,165,255,0.12)" strokeWidth="1" />
                      <circle cx={sphereCenter.x} cy={sphereCenter.y} r="170" stroke="rgba(109,165,255,0.08)" strokeWidth="1" strokeDasharray="4 10" />
                      <path d={`M ${sphereCenter.x - 360} ${sphereCenter.y} L ${sphereCenter.x + 360} ${sphereCenter.y}`} stroke="rgba(109,165,255,0.22)" strokeWidth="1" />
                      <path d={`M ${sphereCenter.x} ${sphereCenter.y - 360} L ${sphereCenter.x} ${sphereCenter.y + 360}`} stroke="rgba(109,165,255,0.22)" strokeWidth="1" />

                      {LINKS.map((link) => {
                        const from = nodeMap[link.from];
                        const to = nodeMap[link.to];
                        if (!from || !to) return null;

                        const enabled = to.status !== "locked";
                        const focused = highlightedPath === link.branch;
                        const gradientId = `g-${link.from}-${link.to}`;

                        return (
                          <g key={gradientId}>
                            <defs>
                              <linearGradient id={gradientId} x1={from.x} y1={from.y} x2={to.x} y2={to.y} gradientUnits="userSpaceOnUse">
                                <stop stopColor={enabled ? BRANCH_STYLES[link.branch].glow : "#3a404f"} />
                                <stop offset="1" stopColor={enabled ? "#f8fafc" : "#3a404f"} />
                              </linearGradient>
                            </defs>
                            <path
                              d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                              stroke={`url(#${gradientId})`}
                              strokeWidth={focused ? 3.2 : 1.8}
                              fill="none"
                              strokeLinecap="round"
                              opacity={highlightedPath ? (focused ? 1 : 0.12) : enabled ? 0.8 : 0.3}
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {nodes.map((node) => {
                      const Icon = node.icon;
                      const style = BRANCH_STYLES[node.branch];
                      const selected = selectedNode.id === node.id;
                      const faded = highlightedPath ? node.branch !== highlightedPath : false;
                      const isBoss = node.kind === "boss";

                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => {
                            setSelectedNodeId(node.id);
                            setSelectedPath(node.branch);
                            setHasInteractedMap(true);
                          }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition-all duration-200 ${selected ? "ring-2 ring-white" : ""} ${faded ? "opacity-25" : "opacity-100"}`}
                          style={{
                            left: node.x,
                            top: node.y,
                            width: isBoss ? 40 : 18,
                            height: isBoss ? 40 : 18,
                            borderColor: node.status === "locked" ? "rgba(255,255,255,0.35)" : style.glow,
                            backgroundColor: node.status === "completed" ? style.glow : node.status === "available" ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.8)",
                            boxShadow: node.status === "completed" || isBoss ? `0 0 ${isBoss ? 30 : 12}px ${style.glow}` : "none",
                          }}
                        >
                          {node.status === "locked" ? <Lock className="h-3 w-3 text-white/60" /> : <Icon className="h-3 w-3 text-black" />}
                          {isBoss && <span className="absolute -top-3 text-[9px] rounded bg-rose-500 px-1 py-0.5 font-bold">BOSS</span>}
                          {selected && <span className="absolute -inset-2 rounded-full border border-white/40" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {BRANCH_ORDER.map((branch) => {
                const meta = BRANCH_STYLES[branch];
                const Icon = meta.icon;
                const active = (selectedPath ?? selectedNode.branch) === branch;
                return (
                  <button
                    key={branch}
                    type="button"
                    onClick={() => {
                      setSelectedPath(branch);
                      setHasInteractedMap(true);
                    }}
                    className={`rounded-2xl border p-3 text-left ${active ? "bg-white/10" : "bg-white/5 border-white/5"}`}
                    style={{ borderColor: active ? meta.glow : undefined }}
                  >
                    <Icon className="h-4 w-4 mb-2" style={{ color: meta.glow }} />
                    <p className="text-xs font-bold">{meta.name}</p>
                    <p className="text-[10px] text-slate-400">{meta.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div>
              <h2 className="text-2xl font-extrabold">{selectedNode.title}</h2>
              <p className="text-slate-300 text-sm mt-2">{selectedNode.description}</p>
              <p className="text-slate-400 text-sm mt-2">Hint: {selectedNode.hint}</p>
              <p className="text-xs mt-2">Estado: <span className="font-semibold capitalize">{selectedNode.status}</span></p>
            </div>

            <div className="rounded-xl border border-white/10 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Progreso del path</p>
              <p className="text-3xl font-black" style={{ color: BRANCH_STYLES[selectedNode.branch].glow }}>{pathProgress}%</p>
              <div className="h-2 bg-slate-800 rounded-full mt-3 overflow-hidden">
                <div className="h-full" style={{ width: `${pathProgress}%`, backgroundColor: BRANCH_STYLES[selectedNode.branch].glow }} />
              </div>
              <p className="text-xs text-slate-400 mt-2">{completedCount}/{pathNodes.length} nodos completados</p>
            </div>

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
