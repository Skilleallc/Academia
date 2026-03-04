import { ComponentType, useEffect, useMemo, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Brain, Coins, Cpu, Diamond, Globe, Heart, Layers, Lock, 
  MessageCircle, PlayCircle, Skull, Target, Users, ZoomIn, ZoomOut, Map as MapIcon
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

// --- CONFIGURACIÓN TÉCNICA ---
type NodeStatus = "locked" | "available" | "completed";
type BranchKey = "hunter" | "mindset" | "architect" | "connector";

const BRANCHES: BranchKey[] = ["hunter", "mindset", "architect", "connector"];
const STORAGE_KEY = "study-catalog-progress-v5";

const BRANCH_META: Record<BranchKey, { name: string; label: string; glow: string; icon: any }> = {
  hunter: { name: "HUNTER", label: "Mercado & Web3", glow: "#f59e0b", icon: Target },
  mindset: { name: "SAGE", label: "Psicología & Coach", glow: "#a855f7", icon: Brain },
  architect: { name: "ARCHITECT", label: "IT & Product", glow: "#22d3ee", icon: Cpu },
  connector: { name: "NOMAD", label: "HR & Engagement", glow: "#10b981", icon: Globe },
};

// Coordenadas tipo POE (Distribución orgánica alrededor del centro)
const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [{ x: -450, y: 50 }, { x: -380, y: -20 }, { x: -300, y: 80 }, { x: -220, y: 0 }, { x: -140, y: 100 }, { x: -80, y: 20 }, { x: -20, y: 150 }],
  mindset: [{ x: -50, y: -450 }, { x: 20, y: -380 }, { x: -80, y: -300 }, { x: 0, y: -220 }, { x: -100, y: -140 }, { x: -20, y: -80 }, { x: -150, y: -20 }],
  architect: [{ x: 450, y: -50 }, { x: 380, y: 20 }, { x: 300, y: -80 }, { x: 220, y: 0 }, { x: 140, y: -100 }, { x: 80, y: -20 }, { x: 20, y: -150 }],
  connector: [{ x: 50, y: 450 }, { x: -20, y: 380 }, { x: 80, y: 300 }, { x: 0, y: 220 }, { x: 100, y: 140 }, { x: 20, y: 80 }, { x: 150, y: 20 }],
};

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  
  // Generación de nodos con persistencia
  const [nodes, setNodes] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);

    return BRANCHES.flatMap((branch) => 
      PATH_COORDS[branch].map((pt, i) => ({
        id: `${branch}-${i}`,
        branch,
        x: pt.x,
        y: pt.y,
        status: i === 0 ? "available" : "locked",
        kind: i === 6 ? "boss" : "mission",
        icon: i === 6 ? Skull : [Globe, Layers, Coins, Heart, PlayCircle, Target][i % 6]
      }))
    );
  });

  const [selectedPath, setSelectedPath] = useState<BranchKey>("hunter");
  const [zoom, setZoom] = useState(0.85);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
  }, [nodes]);

  const activeNodes = useMemo(() => nodes.filter((n: any) => n.branch === selectedPath), [nodes, selectedPath]);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col font-sans overflow-hidden">
      <style>{`
        .poe-grid {
          background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 0);
          background-size: 50px 50px;
        }
        .node-glow { filter: drop-shadow(0 0 10px var(--glow)); }
        .connection-line { stroke: var(--glow); stroke-width: 2; stroke-dasharray: 5; opacity: 0.3; }
        .poe-panel { background: rgba(15, 15, 15, 0.7); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.08); }
      `}</style>

      <Navbar />

      <main className="flex-1 flex flex-col p-8 relative">
        {/* HEADER: Título y Selector (Arreglado para no perder el menú superior) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 z-20 gap-4">
          <div>
            <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic">Árbol de Progreso</h1>
            <p className="text-slate-500 text-[10px] tracking-[0.5em] font-bold mt-1 uppercase">Evolution Mastery System</p>
          </div>

          <div className="poe-panel p-1.5 rounded-2xl flex shadow-2xl overflow-x-auto max-w-full">
            {BRANCHES.map((branch) => {
              const Icon = BRANCH_META[branch].icon;
              const isActive = selectedPath === branch;
              return (
                <button
                  key={branch}
                  onClick={() => setSelectedPath(branch)}
                  className={`flex flex-col items-center justify-center min-w-[85px] py-3 rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-white/10 ring-1 ring-white/20' : 'opacity-30 hover:opacity-100'
                  }`}
                >
                  <Icon size={20} style={{ color: BRANCH_META[branch].glow }} className={isActive ? 'node-glow' : ''} />
                  <span className="text-[9px] font-black tracking-widest mt-1.5 uppercase" style={{ color: isActive ? '#fff' : BRANCH_META[branch].glow }}>
                    {BRANCH_META[branch].name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAPA ESTILO POE */}
        <div 
          className="flex-1 poe-grid rounded-[3rem] border border-white/5 relative overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,1)] bg-[#050505]"
          onMouseDown={(e) => { setIsDragging(true); dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
          onMouseMove={(e) => { if(isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); }}
          onMouseUp={() => setIsDragging(false)}
        >
          {/* Controles Flotantes */}
          <div className="absolute left-8 bottom-8 flex flex-col gap-3 z-30">
             <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="w-11 h-11 poe-panel rounded-xl flex items-center justify-center hover:bg-white/10 transition"><ZoomIn size={18}/></button>
             <button onClick={() => setZoom(z => Math.max(0.4, z - 0.1))} className="w-11 h-11 poe-panel rounded-xl flex items-center justify-center hover:bg-white/10 transition"><ZoomOut size={18}/></button>
          </div>

          {/* Canvas de Nodos */}
          <div 
            className="w-full h-full flex items-center justify-center"
            style={{ 
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out'
            }}
          >
            <div className="relative w-0 h-0">
              {/* Marca de agua central */}
              <div className="absolute -translate-x-1/2 -translate-y-1/2 opacity-[0.02] select-none pointer-events-none">
                 <span className="text-[250px] font-black italic uppercase tracking-tighter">{selectedPath}</span>
              </div>

              {/* LÍNEAS DE CONEXIÓN */}
              <svg className="absolute inset-0 overflow-visible pointer-events-none" style={{ ['--glow' as any]: BRANCH_META[selectedPath].glow }}>
                {activeNodes.map((node: any, i: number) => {
                  if (i === 0) return null;
                  const prev = activeNodes[i-1];
                  return (
                    <line 
                      key={`line-${i}`}
                      x1={prev.x} y1={prev.y} x2={node.x} y2={node.y}
                      className="connection-line"
                    />
                  );
                })}
              </svg>

              {/* NODOS */}
              {activeNodes.map((node: any) => {
                const Icon = node.icon;
                const isBoss = node.kind === "boss";
                const isCompleted = node.status === "completed";
                const isLocked = node.status === "locked";

                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: node.x, top: node.y }}
                  >
                    <button
                      className={`
                        relative flex items-center justify-center rounded-full border-2 transition-all duration-500
                        ${isLocked ? 'grayscale opacity-20' : 'hover:scale-125 cursor-pointer'}
                      `}
                      style={{ 
                        width: isBoss ? 60 : 40, height: isBoss ? 60 : 40,
                        backgroundColor: isCompleted ? BRANCH_META[selectedPath].glow : '#0a0a0a',
                        borderColor: isLocked ? 'rgba(255,255,255,0.1)' : BRANCH_META[selectedPath].glow,
                        ['--glow' as any]: BRANCH_META[selectedPath].glow
                      }}
                    >
                      <Icon size={isBoss ? 28 : 18} color={isCompleted ? '#000' : '#fff'} />
                      
                      {/* Aura pulsante para bosses disponibles */}
                      {isBoss && !isLocked && (
                        <div className="absolute inset-[-10px] border border-white/10 rounded-full animate-pulse opacity-50" />
                      )}
                    </button>
                    
                    {/* Tooltip simple */}
                    <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none z-50">
                       <div className="bg-black border border-white/20 px-3 py-1 rounded text-[10px] whitespace-nowrap font-bold uppercase tracking-widest">
                         {isBoss ? 'Final Challenge' : `Phase 0${node.id.split('-')[1]}`}
                       </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StudyCatalog;
