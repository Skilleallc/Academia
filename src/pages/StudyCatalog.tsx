import { ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Brain, Coins, Cpu, Diamond, Globe, Heart, Layers, Lock, 
  MessageCircle, PlayCircle, Skull, Target, Users, ZoomIn, ZoomOut, Map as MapIcon,
  X, CheckCircle2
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
const BRANCH_META: Record<BranchKey, { name: string; glow: string; icon: any }> = {
  hunter: { name: "HUNTER", glow: "#f59e0b", icon: Target },
  mindset: { name: "SAGE", glow: "#a855f7", icon: Brain },
  architect: { name: "ARCHITECT", glow: "#22d3ee", icon: Cpu },
  connector: { name: "NOMAD", glow: "#10b981", icon: Globe },
};

const STORAGE_KEY = "progress-tree-v7";

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  
  const [nodes, setNodes] = useState<SkillNode[]>(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);

    const initialNodes: SkillNode[] = [];
    
    // NODO CENTRAL (Meta final)
    initialNodes.push({
      id: "core-center", title: "THE CORE", description: "Has alcanzado la maestría absoluta.",
      branch: "hunter", kind: "core", status: "locked", x: 0, y: 0, type: "text"
    });

    // GENERAR RAMAS: De afuera (distancia 500) hacia adentro (distancia 80)
    BRANCHES.forEach((branch, bIdx) => {
      const angle = (bIdx * Math.PI) / 2; // Cruz: 0, 90, 180, 270 grados
      for (let i = 1; i <= 6; i++) {
        // i=1 es el más ALEJADO (extremo), i=6 es el más CERCANO al centro (boss)
        const distance = 550 - (i * 75); 
        initialNodes.push({
          id: `${branch}-${i}`,
          title: `${BRANCH_META[branch].name} - Nivel ${i}`,
          description: `Desafío de la senda ${branch}. Completa este nodo para acercarte al núcleo.`,
          branch,
          kind: i === 6 ? "boss" : "mission",
          status: i === 1 ? "available" : "locked", // Solo el de afuera está disponible al inicio
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          type: i % 3 === 0 ? "quiz" : i % 2 === 0 ? "video" : "text",
          content: "https://www.w3schools.com/html/mov_bbb.mp4"
        });
      }
    });
    return initialNodes;
  });

  const [selectedPath, setSelectedPath] = useState<BranchKey>("hunter");
  const [activeNode, setActiveNode] = useState<SkillNode | null>(null);
  const [zoom, setZoom] = useState(0.8);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
  }, [nodes]);

  const completeNode = (id: string) => {
    setNodes(prev => {
      const newNodes = prev.map(n => n.id === id ? { ...n, status: "completed" as NodeStatus } : n);
      const [branch, levelStr] = id.split("-");
      const nextLevel = parseInt(levelStr) + 1;
      const nextId = `${branch}-${nextLevel}`;
      
      return newNodes.map(n => n.id === nextId && n.status === "locked" ? { ...n, status: "available" as NodeStatus } : n);
    });
    setActiveNode(null);
  };

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#050508] text-slate-100 flex flex-col font-sans overflow-hidden">
      <style>{`
        .map-canvas { background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 0); background-size: 50px 50px; }
        .node-pulse { animation: nodePulse 2s infinite; }
        @keyframes nodePulse { 
          0% { box-shadow: 0 0 0 0px var(--glow-alpha); }
          100% { box-shadow: 0 0 0 15px transparent; }
        }
        .path-active { filter: drop-shadow(0 0 20px var(--glow)); opacity: 1 !important; z-index: 20; }
        .glass-ui { background: rgba(10, 10, 15, 0.8); backdrop-filter: blur(15px); border: 1px solid rgba(255,255,255,0.1); }
      `}</style>

      <Navbar />

      <main className="flex-1 flex flex-col p-6 relative">
        {/* HEADER & SELECTOR SUPERIOR */}
        <div className="flex justify-between items-center z-30 mb-4">
          <div>
            <h1 className="text-5xl font-black tracking-tighter italic text-white uppercase">Árbol de Progreso</h1>
            <p className="text-amber-500/80 text-[10px] tracking-[0.6em] font-bold">RADIAL CONVERGENCE</p>
          </div>

          <div className="glass-ui p-1.5 rounded-2xl flex gap-1 shadow-2xl">
            {BRANCHES.map(b => (
              <button key={b} onClick={() => setSelectedPath(b)} 
                className={`flex flex-col items-center justify-center w-20 py-2 rounded-xl transition-all ${selectedPath === b ? 'bg-white/10 ring-1 ring-white/20' : 'opacity-40 hover:opacity-100'}`}>
                {(() => { const Ico = BRANCH_META[b].icon; return <Ico size={18} style={{ color: BRANCH_META[b].glow }} /> })()}
                <span className="text-[8px] font-black mt-1 uppercase" style={{ color: BRANCH_META[b].glow }}>{BRANCH_META[b].name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* MAPA DINÁMICO */}
        <div className="flex-1 relative rounded-[3rem] border border-white/5 overflow-hidden map-canvas shadow-[inset_0_0_150px_rgba(0,0,0,1)]"
          onMouseDown={(e) => { setIsDragging(true); dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
          onMouseMove={(e) => { if(isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); }}
          onMouseUp={() => setIsDragging(false)}>
          
          <div className="w-full h-full flex items-center justify-center"
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            
            <div className="relative">
              {/* LÍNEAS DE CONEXIÓN (De fuera hacia adentro) */}
              <svg className="absolute inset-0 overflow-visible pointer-events-none">
                {nodes.map((node) => {
                  const [branch, level] = node.id.split("-");
                  if (level === "1") return null;
                  const prevLevel = parseInt(level) - 1;
                  const prevNode = nodes.find(n => n.id === `${branch}-${prevLevel}`);
                  if (!prevNode) return null;

                  const isActive = node.branch === selectedPath;
                  return (
                    <line key={`l-${node.id}`} x1={prevNode.x} y1={prevNode.y} x2={node.x} y2={node.y}
                      stroke={isActive ? BRANCH_META[selectedPath].glow : "rgba(255,255,255,0.05)"}
                      strokeWidth={isActive ? 3 : 1} opacity={isActive ? 1 : 0.2} strokeDasharray={node.status === 'locked' ? "8,4" : "0"}
                      style={{ transition: 'all 0.6s ease' }} />
                  );
                })}
              </svg>

              {/* NODOS */}
              {nodes.map(node => {
                const isSelectedBranch = node.branch === selectedPath;
                const Icon = node.kind === 'boss' ? Skull : node.kind === 'core' ? Diamond : BRANCH_META[node.branch].icon;
                
                return (
                  <div key={node.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: node.x, top: node.y }}>
                    <button 
                      onClick={() => node.status !== "locked" && setActiveNode(node)}
                      className={`relative rounded-full border-2 flex items-center justify-center transition-all duration-500
                        ${node.status === "locked" ? "opacity-20 grayscale cursor-not-allowed" : "cursor-pointer hover:scale-125 z-20"}
                        ${node.status === "available" ? "node-pulse" : ""}
                        ${isSelectedBranch ? "path-active scale-110" : "scale-90 opacity-40"}
                      `}
                      style={{
                        width: node.kind === 'mission' ? 44 : 64, height: node.kind === 'mission' ? 44 : 64,
                        borderColor: isSelectedBranch ? BRANCH_META[node.branch].glow : "rgba(255,255,255,0.2)",
                        backgroundColor: node.status === "completed" ? BRANCH_META[node.branch].glow : "#050505",
                        ['--glow' as any]: BRANCH_META[node.branch].glow,
                        ['--glow-alpha' as any]: `${BRANCH_META[node.branch].glow}44`
                      } as any}>
                      {node.status === "locked" ? <Lock size={14}/> : <Icon size={node.kind === 'mission' ? 18 : 30} color={node.status === "completed" ? "#000" : "#fff"}/>}
                    </button>
                    {isSelectedBranch && node.status !== "locked" && (
                      <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[8px] font-bold text-white/40 whitespace-nowrap uppercase tracking-tighter">
                        {node.kind === 'boss' ? 'Gatekeeper' : `Paso 0${node.id.split('-')[1]}`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ZOOM CONTROLS */}
          <div className="absolute left-8 bottom-8 flex flex-col gap-2 z-40">
             <button onClick={() => setZoom(z => Math.min(2, z + 0.2))} className="w-10 h-10 glass-ui rounded-xl flex items-center justify-center hover:bg-white/10"><ZoomIn size={18}/></button>
             <button onClick={() => setZoom(z => Math.max(0.4, z - 0.2))} className="w-10 h-10 glass-ui rounded-xl flex items-center justify-center hover:bg-white/10"><ZoomOut size={18}/></button>
          </div>
        </div>
      </main>

      {/* MODAL DE CONTENIDO */}
      {activeNode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
          <div className="glass-ui max-w-4xl w-full rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] animate-in fade-in zoom-in-95">
            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div>
                <span className="text-[10px] font-black tracking-[0.5em] text-amber-500 uppercase">Fase de Contenido</span>
                <h2 className="text-3xl font-black mt-1 text-white">{activeNode.title}</h2>
              </div>
              <button onClick={() => setActiveNode(null)} className="p-2 hover:bg-white/10 rounded-full transition text-white/50 hover:text-white"><X /></button>
            </div>
            
            <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <p className="text-slate-300 text-lg leading-relaxed">{activeNode.description}</p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <CheckCircle2 size={18} className="text-amber-500" />
                    <span>Visualiza el video introductorio</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <CheckCircle2 size={18} className="text-amber-500" />
                    <span>Resuelve el cuestionario de validación</span>
                  </div>
                </div>

                {activeNode.status !== "completed" ? (
                   <Button className="w-full h-16 rounded-2xl font-black text-xl tracking-tighter shadow-2xl" 
                     style={{ backgroundColor: BRANCH_META[activeNode.branch].glow, color: '#000' }}
                     onClick={() => completeNode(activeNode.id)}>
                     DOMINAR ESTA FASE
                   </Button>
                ) : (
                  <div className="h-16 flex items-center justify-center bg-green-500/10 border border-green-500/20 text-green-500 rounded-2xl font-black uppercase tracking-[0.2em]">
                    Fase Superada
                  </div>
                )}
              </div>
              
              <div className="aspect-video bg-black rounded-[2rem] overflow-hidden border border-white/10 relative">
                {activeNode.type === 'video' ? (
                  <video src={activeNode.content} controls className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white/5 to-transparent">
                    <Layers size={40} className="text-white/10 mb-4" />
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Contenido de {activeNode.type}</p>
                  </div>
                )}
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
