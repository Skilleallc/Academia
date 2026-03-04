import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Brain, Cpu, Diamond, Globe, Lock, Layers, Target, ZoomIn, ZoomOut, 
  Map as MapIcon, X, CheckCircle2, Skull, Info, Zap, BarChart3, Clock, Flame
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

// --- TIPOS ---
type NodeStatus = "locked" | "available" | "completed";
type BranchKey = "hunter" | "mindset" | "architect" | "connector";

interface SkillNode {
  id: string;
  title: string;
  description: string;
  branch: BranchKey;
  kind: "mission" | "boss" | "core";
  status: NodeStatus;
  x: number;
  y: number;
  type: "video" | "text" | "quiz";
  duration: string; // Ej: "15 min"
  difficulty: "Básico" | "Intermedio" | "Elite";
  content?: string;
}

const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const BRANCH_META: Record<BranchKey, { name: string; glow: string; icon: any; lore: string }> = {
  hunter: { name: "HUNTER", glow: "#f59e0b", icon: Target, lore: "Rastreo de activos de alto valor y arbitraje en mercados volátiles." },
  mindset: { name: "SAGE", glow: "#a855f7", icon: Brain, lore: "Fortaleza mental extrema y optimización de estados de flujo cognitivo." },
  architect: { name: "ARCHITECT", glow: "#22d3ee", icon: Cpu, lore: "Diseño de infraestructuras escalables y protocolos de automatización." },
  connector: { name: "NOMAD", glow: "#10b981", icon: Globe, lore: "Ingeniería de redes humanas y expansión de influencia global." },
};

const STORAGE_KEY = "poe-tree-v10";

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);

    const initialNodes: SkillNode[] = [];
    initialNodes.push({ id: "core-center", title: "THE CORE", description: "El nexo de todas las realidades.", branch: "hunter", kind: "core", status: "locked", x: 0, y: 0, type: "text", duration: "∞", difficulty: "Elite" });

    BRANCHES.forEach((branch, bIdx) => {
      const baseAngle = (bIdx * Math.PI) / 2;
      for (let i = 1; i <= 6; i++) {
        const progress = i / 7;
        const targetDist = 600 * (1 - progress);
        initialNodes.push({
          id: `${branch}-${i}`,
          title: `${BRANCH_META[branch].name} - Nivel ${i}`,
          description: i === 6 ? "Enfréntate al guardián de la red para sincronizar tu señal con el Core." : "Decodifica los protocolos base para fortalecer tu conexión con esta rama.",
          branch, kind: i === 6 ? "boss" : "mission", status: i === 1 ? "available" : "locked",
          x: Math.cos(baseAngle) * targetDist + (Math.random() * 100 - 50),
          y: Math.sin(baseAngle) * targetDist + (Math.random() * 100 - 50),
          type: i % 3 === 0 ? "quiz" : i % 2 === 0 ? "video" : "text",
          duration: `${i * 12} min`,
          difficulty: i < 3 ? "Básico" : i < 6 ? "Intermedio" : "Elite",
          content: "https://www.w3schools.com/html/mov_bbb.mp4"
        });
      }
    });
    return initialNodes;
  });

  const [selectedPath, setSelectedPath] = useState<BranchKey>("hunter");
  const [activeNode, setActiveNode] = useState<SkillNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);
  const [zoom, setZoom] = useState(0.7);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes)), [nodes]);

  const completeNode = (id: string) => {
    setNodes(prev => {
      const newNodes = prev.map(n => n.id === id ? { ...n, status: "completed" as NodeStatus } : n);
      const [branch, levelStr] = id.split("-");
      const nextId = `${branch}-${parseInt(levelStr) + 1}`;
      return newNodes.map(n => n.id === nextId ? { ...n, status: "available" as NodeStatus } : n);
    });
    setActiveNode(null);
  };

  const currentInfo = hoveredNode || activeNode;
  const completedCount = nodes.filter(n => n.status === 'completed').length;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#020205] text-slate-100 flex flex-col font-sans overflow-hidden">
      <style>{`
        .poe-canvas { background: radial-gradient(circle at center, #0a0a1a 0%, #020205 100%); }
        .hud-panel { background: linear-gradient(180deg, rgba(10,10,20,0.95) 0%, rgba(2,2,5,0.98) 100%); backdrop-filter: blur(25px); border-left: 1px solid rgba(255,255,255,0.05); }
        .node-glow { filter: drop-shadow(0 0 12px var(--glow)); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .line-org { stroke: var(--glow); stroke-width: 2; opacity: 0.1; transition: all 0.6s; }
        .line-active { opacity: 0.8; stroke-width: 3; filter: drop-shadow(0 0 8px var(--glow)); }
        .node-hover { scale: 1.25; z-index: 50; border-color: #fff !important; }
      `}</style>

      <Navbar />

      <main className="flex-1 flex overflow-hidden">
        {/* LADO IZQUIERDO: ÁRBOL DE PROGRESO */}
        <div className="flex-1 flex flex-col relative p-6">
          <div className="flex justify-between items-center z-30 mb-4 bg-black/40 p-2 rounded-3xl border border-white/5 backdrop-blur-lg">
            <h1 className="text-3xl font-black italic tracking-tighter px-6 uppercase text-white/90">Árbol de Progreso</h1>
            <div className="flex gap-1 pr-1">
              {BRANCHES.map(b => (
                <button key={b} onClick={() => setSelectedPath(b)} 
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${selectedPath === b ? 'bg-white/10 ring-1 ring-white/30' : 'opacity-30 hover:opacity-100'}`}>
                  {(() => { const Ico = BRANCH_META[b].icon; return <Ico size={16} style={{ color: BRANCH_META[b].glow }} /> })()}
                  <span className="text-[10px] font-black tracking-widest" style={{ color: BRANCH_META[b].glow }}>{BRANCH_META[b].name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 relative rounded-[3.5rem] border border-white/5 overflow-hidden poe-canvas shadow-[inset_0_0_120px_rgba(0,0,0,1)]"
            onMouseDown={(e) => { setIsDragging(true); dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
            onMouseMove={(e) => { if(isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); }}
            onMouseUp={() => setIsDragging(false)}>
            
            <div className="w-full h-full flex items-center justify-center"
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.2, 0, 0, 1)' }}>
              <div className="relative">
                <svg className="absolute inset-0 overflow-visible pointer-events-none">
                  {nodes.map(node => {
                    const [branch, level] = node.id.split("-");
                    if (level === "1") return null;
                    const prev = nodes.find(n => n.id === `${branch}-${parseInt(level)-1}`);
                    if (!prev) return null;
                    const isActive = node.branch === selectedPath;
                    return (
                      <path key={`p-${node.id}`} 
                        d={`M ${prev.x} ${prev.y} C ${(prev.x+node.x)/2} ${prev.y}, ${(prev.x+node.x)/2} ${node.y}, ${node.x} ${node.y}`}
                        fill="none" className={`line-org ${isActive ? 'line-active' : ''}`}
                        style={{ ['--glow' as any]: BRANCH_META[node.branch as BranchKey].glow }} />
                    );
                  })}
                </svg>

                {nodes.map(node => {
                  const isSelectedBranch = node.branch === selectedPath;
                  const Icon = node.kind === 'boss' ? Skull : node.kind === 'core' ? Diamond : BRANCH_META[node.branch].icon;
                  const isLocked = node.status === "locked";
                  return (
                    <div key={node.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: node.x, top: node.y }}>
                      <button 
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onClick={() => setActiveNode(node)}
                        className={`relative rounded-full border-2 flex items-center justify-center transition-all
                          ${isLocked ? "opacity-30 grayscale" : "cursor-pointer z-20"}
                          ${node.status === "available" ? "animate-pulse" : ""}
                          ${isSelectedBranch ? "node-glow" : "opacity-20"}
                          ${currentInfo?.id === node.id ? "node-hover" : ""}`}
                        style={{
                          width: node.kind === 'mission' ? 46 : 72, height: node.kind === 'mission' ? 46 : 72,
                          borderColor: isSelectedBranch ? BRANCH_META[node.branch].glow : "rgba(255,255,255,0.1)",
                          backgroundColor: node.status === "completed" ? BRANCH_META[node.branch].glow : "#050505",
                          ['--glow' as any]: BRANCH_META[node.branch].glow
                        } as any}>
                        {isLocked ? <Lock size={16} className="text-white/40" /> : <Icon size={node.kind === 'mission' ? 18 : 34} color={node.status === "completed" ? "#000" : "#fff"}/>}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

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
