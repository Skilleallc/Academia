import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Brain, Cpu, Diamond, Globe, Lock, Layers, Target, ZoomIn, ZoomOut, 
  Map as MapIcon, X, CheckCircle2, Skull, Info, Zap, BarChart3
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
  content?: string;
}

const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const BRANCH_META: Record<BranchKey, { name: string; glow: string; icon: any; lore: string }> = {
  hunter: { name: "HUNTER", glow: "#f59e0b", icon: Target, lore: "Especialización en captura de valor, arbitraje y flujos de mercado Web3." },
  mindset: { name: "SAGE", glow: "#a855f7", icon: Brain, lore: "Maestría en psicología conductual, resiliencia cognitiva y estados de flujo." },
  architect: { name: "ARCHITECT", glow: "#22d3ee", icon: Cpu, lore: "Construcción de sistemas, infraestructura técnica y despliegue de producto." },
  connector: { name: "NOMAD", glow: "#10b981", icon: Globe, lore: "Networking de alto nivel, ingeniería social y expansión de comunidades." },
};

const STORAGE_KEY = "poe-tree-v9";

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);

    const initialNodes: SkillNode[] = [];
    initialNodes.push({ id: "core-center", title: "THE CORE", description: "El nexo de todas las realidades.", branch: "hunter", kind: "core", status: "locked", x: 0, y: 0, type: "text" });

    BRANCHES.forEach((branch, bIdx) => {
      const baseAngle = (bIdx * Math.PI) / 2;
      for (let i = 1; i <= 6; i++) {
        const progress = i / 7;
        const targetDist = 600 * (1 - progress);
        const jitter = 90;
        initialNodes.push({
          id: `${branch}-${i}`,
          title: `${BRANCH_META[branch].name} - Phase ${i}`,
          description: `Fragmento de conocimiento nivel ${i}. Supera este desafío para avanzar hacia la convergencia del Core.`,
          branch, kind: i === 6 ? "boss" : "mission", status: i === 1 ? "available" : "locked",
          x: Math.cos(baseAngle) * targetDist + (Math.random() * jitter - jitter/2),
          y: Math.sin(baseAngle) * targetDist + (Math.random() * jitter - jitter/2),
          type: i % 3 === 0 ? "quiz" : i % 2 === 0 ? "video" : "text",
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
        .hud-panel { background: linear-gradient(180deg, rgba(15,15,25,0.9) 0%, rgba(5,5,10,0.95) 100%); backdrop-filter: blur(20px); border-left: 1px solid rgba(255,255,255,0.05); }
        .node-glow { filter: drop-shadow(0 0 10px var(--glow)); transition: all 0.3s ease; }
        .line-org { stroke: var(--glow); stroke-width: 2; opacity: 0.15; transition: all 0.5s; }
        .line-active { opacity: 1; stroke-width: 3; filter: drop-shadow(0 0 5px var(--glow)); }
      `}</style>

      <Navbar />

      <main className="flex-1 flex overflow-hidden">
        {/* LADO IZQUIERDO: MAPA Y SELECTOR SUPERIOR */}
        <div className="flex-1 flex flex-col relative p-6">
          {/* Selector de Ruta Superior */}
          <div className="flex justify-between items-center z-30 mb-4 bg-black/40 p-2 rounded-3xl border border-white/5 backdrop-blur-md">
            <h1 className="text-3xl font-black italic tracking-tighter px-4">ÁRBOL DE PROGRESO</h1>
            <div className="flex gap-1">
              {BRANCHES.map(b => (
                <button key={b} onClick={() => setSelectedPath(b)} 
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${selectedPath === b ? 'bg-white/10 ring-1 ring-white/20' : 'opacity-30 hover:opacity-100'}`}>
                  {(() => { const Ico = BRANCH_META[b].icon; return <Ico size={16} style={{ color: BRANCH_META[b].glow }} /> })()}
                  <span className="text-[10px] font-black tracking-widest" style={{ color: BRANCH_META[b].glow }}>{BRANCH_META[b].name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Área del Mapa */}
          <div className="flex-1 relative rounded-[3rem] border border-white/5 overflow-hidden poe-canvas shadow-[inset_0_0_100px_rgba(0,0,0,1)]"
            onMouseDown={(e) => { setIsDragging(true); dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
            onMouseMove={(e) => { if(isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); }}
            onMouseUp={() => setIsDragging(false)}>
            
            <div className="w-full h-full flex items-center justify-center"
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: isDragging ? 'none' : 'transform 0.4s ease-out' }}>
              <div className="relative">
                {/* Conexiones */}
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

                {/* Nodos */}
                {nodes.map(node => {
                  const isSelectedBranch = node.branch === selectedPath;
                  const Icon = node.kind === 'boss' ? Skull : node.kind === 'core' ? Diamond : BRANCH_META[node.branch].icon;
                  const canOpen = node.status !== "locked";
                  return (
                    <div key={node.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: node.x, top: node.y }}>
                      <button 
                        onMouseEnter={() => setHoveredNode(node)}
                        onMouseLeave={() => setHoveredNode(null)}
                        onClick={() => canOpen && setActiveNode(node)}
                        className={`relative rounded-full border-2 flex items-center justify-center transition-all duration-300
                          ${!canOpen ? "opacity-10 grayscale scale-75" : "cursor-pointer z-20 hover:scale-125"}
                          ${node.status === "available" ? "animate-pulse" : ""}
                          ${isSelectedBranch ? "node-glow" : "opacity-30"}`}
                        style={{
                          width: node.kind === 'mission' ? 45 : 70, height: node.kind === 'mission' ? 45 : 70,
                          borderColor: isSelectedBranch ? BRANCH_META[node.branch].glow : "rgba(255,255,255,0.1)",
                          backgroundColor: node.status === "completed" ? BRANCH_META[node.branch].glow : "#050505",
                          ['--glow' as any]: BRANCH_META[node.branch].glow
                        } as any}>
                        <Icon size={node.kind === 'mission' ? 18 : 34} color={node.status === "completed" ? "#000" : "#fff"}/>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Zoom */}
            <div className="absolute left-6 bottom-6 flex flex-col gap-2 z-40">
               <button onClick={() => setZoom(z => Math.min(2, z + 0.2))} className="w-10 h-10 bg-black/60 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all"><ZoomIn size={18}/></button>
               <button onClick={() => setZoom(z => Math.max(0.4, z - 0.2))} className="w-10 h-10 bg-black/60 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all"><ZoomOut size={18}/></button>
            </div>
          </div>
        </div>

        {/* PANEL DERECHO: HUD DE INFORMACIÓN */}
        <aside className="w-96 hud-panel flex flex-col p-8 z-30">
          <div className="flex-1 space-y-8">
            {currentInfo ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-white/5" style={{ color: BRANCH_META[currentInfo.branch].glow }}>
                    {(() => { const Ico = BRANCH_META[currentInfo.branch].icon; return <Ico size={24} /> })()}
                  </div>
                  <div>
                    <h3 className="text-xs font-black tracking-[0.3em] text-white/40 uppercase">Senda {currentInfo.branch}</h3>
                    <h2 className="text-2xl font-black text-white">{currentInfo.title}</h2>
                  </div>
                </div>

                <div className="space-y-6">
                  <section>
                    <h4 className="flex items-center gap-2 text-[10px] font-bold text-amber-500 tracking-widest uppercase mb-2">
                      <Info size={12}/> Descripción del Nodo
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed italic border-l-2 border-white/10 pl-4">
                      {currentInfo.description}
                    </p>
                  </section>

                  <section className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <h4 className="text-[10px] font-bold text-white/60 tracking-widest uppercase mb-3 flex items-center gap-2">
                      <Zap size={12} className="text-yellow-500"/> Atributos de Rama
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {BRANCH_META[currentInfo.branch].lore}
                    </p>
                  </section>

                  <div className="pt-4">
                    <div className="flex justify-between text-[10px] font-bold mb-2 uppercase tracking-tighter">
                      <span className="text-slate-500">Estado de Sincronización</span>
                      <span style={{ color: BRANCH_META[currentInfo.branch].glow }}>{currentInfo.status}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full transition-all duration-1000" 
                        style={{ 
                          width: currentInfo.status === 'completed' ? '100%' : currentInfo.status === 'available' ? '50%' : '0%',
                          backgroundColor: BRANCH_META[currentInfo.branch].glow 
                        }} />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col">
                <div className="mb-10">
                  <h2 className="text-3xl font-black italic mb-2 tracking-tighter">GLOBAL STATUS</h2>
                  <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">Análisis de Progreso Temporada 2026</p>
                </div>
                
                <div className="space-y-4">
                  <div className="p-6 rounded-3xl bg-white/5 border border-white/5 flex items-center gap-6">
                    <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                      <BarChart3 />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nodos Conquistados</p>
                      <p className="text-3xl font-black">{completedCount} <span className="text-sm text-slate-600">/ 25</span></p>
                    </div>
                  </div>

                  <div className="p-6 rounded-3xl bg-white/5 border border-white/5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Dominio de Ramas</p>
                    <div className="space-y-3">
                      {BRANCHES.map(b => (
                        <div key={b} className="flex items-center gap-3">
                          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: BRANCH_META[b].glow }} />
                          <span className="text-[10px] font-bold text-slate-400 w-20">{BRANCH_META[b].name}</span>
                          <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full" style={{ width: `${(nodes.filter(n => n.branch === b && n.status === 'completed').length / 6) * 100}%`, backgroundColor: BRANCH_META[b].glow }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto p-6 bg-amber-500/10 rounded-3xl border border-amber-500/20">
                  <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] mb-2">Consejo del Guía</p>
                  <p className="text-xs text-amber-200/60 leading-relaxed italic">"Selecciona una rama superior para iluminar el camino. Los nodos se desbloquean desde el borde exterior hacia el Core."</p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* MODAL DE CONTENIDO */}
      {activeNode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-2xl">
          <div className="bg-[#08080c] border border-white/10 max-w-5xl w-full rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95">
            <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/5">
              <h2 className="text-4xl font-black italic tracking-tighter text-white uppercase">{activeNode.title}</h2>
              <button onClick={() => setActiveNode(null)} className="h-12 w-12 flex items-center justify-center hover:bg-white/5 rounded-full transition text-white/40"><X size={24} /></button>
            </div>
            <div className="p-10 grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-slate-300 text-lg leading-relaxed italic">"{activeNode.description}"</p>
                {activeNode.status !== "completed" ? (
                   <Button className="w-full h-16 rounded-2xl font-black text-xl tracking-tighter" style={{ backgroundColor: BRANCH_META[activeNode.branch].glow, color: '#000' }} onClick={() => completeNode(activeNode.id)}>CONQUISTAR FASE</Button>
                ) : <div className="h-16 flex items-center justify-center bg-green-500/10 text-green-500 rounded-2xl font-black uppercase tracking-widest">Fase Completada</div>}
              </div>
              <div className="aspect-video bg-black rounded-[2rem] border border-white/10 flex items-center justify-center overflow-hidden">
                {activeNode.type === 'video' ? <video src={activeNode.content} controls className="w-full h-full object-cover" /> : <Layers size={60} className="text-white/5" />}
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
