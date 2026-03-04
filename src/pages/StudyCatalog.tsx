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
const STORAGE_KEY = "study-catalog-progress-v4";

const BRANCH_META: Record<BranchKey, { name: string; label: string; glow: string; icon: any }> = {
  hunter: { name: "HUNTER", label: "Mercado & Web3", glow: "#f59e0b", icon: Target },
  mindset: { name: "SAGE", label: "Psicología & Coach", glow: "#a855f7", icon: Brain },
  architect: { name: "ARCHITECT", label: "IT & Product", glow: "#22d3ee", icon: Cpu },
  connector: { name: "NOMAD", label: "HR & Engagement", glow: "#10b981", icon: Globe },
};

// Coordenadas fijas para que los nodos no desaparezcan
const PATH_COORDS: Record<BranchKey, Array<{ x: number; y: number }>> = {
  hunter: [{ x: -300, y: 0 }, { x: -200, y: -50 }, { x: -100, y: -20 }, { x: 0, y: -80 }, { x: 120, y: -30 }, { x: 250, y: 0 }, { x: 400, y: 20 }],
  mindset: [{ x: 0, y: -300 }, { x: 50, y: -200 }, { x: -30, y: -100 }, { x: 70, y: 0 }, { x: -20, y: 120 }, { x: 40, y: 250 }, { x: 0, y: 400 }],
  architect: [{ x: 300, y: 0 }, { x: 200, y: 50 }, { x: 100, y: 20 }, { x: 0, y: 80 }, { x: -120, y: 30 }, { x: -250, y: 0 }, { x: -400, y: -20 }],
  connector: [{ x: 0, y: 300 }, { x: -50, y: 200 }, { x: 30, y: 100 }, { x: -70, y: 0 }, { x: 20, y: -120 }, { x: -40, y: -250 }, { x: 0, y: -400 }],
};

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  
  // 1. Generación de datos iniciales para que siempre haya nodos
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
  const [zoom, setZoom] = useState(1);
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
        .poe-container {
          background-color: #050505;
          background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0);
          background-size: 40px 40px;
        }
        .node-active-glow { filter: drop-shadow(0 0 15px var(--glow)); }
        .poe-card { background: rgba(10, 10, 10, 0.8); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1); }
      `}</style>

      <Navbar />

      <main className="flex-1 flex flex-col p-8 relative">
        {/* ENCABEZADO: Título y Selector de Paths (Recuperado de Imagen 1) */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 z-20 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black tracking-tighter text-white uppercase italic">Árbol de Progreso</h1>
            <p className="text-amber-500/60 text-[10px] tracking-[0.5em] font-bold mt-2">SKILL TREE • SEASON 2026</p>
          </div>

          {/* Selector de Ruta Superior */}
          <div className="poe-card p-1.5 rounded-2xl flex shadow-2xl">
            {BRANCHES.map((branch) => {
              const Icon = BRANCH_META[branch].icon;
              const isActive = selectedPath === branch;
              return (
                <button
                  key={branch}
                  onClick={() => setSelectedPath(branch)}
                  className={`flex flex-col items-center justify-center w-24 py-3 rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-white/10 ring-1 ring-white/20' : 'opacity-30 hover:opacity-100'
                  }`}
                >
                  <Icon size={22} style={{ color: BRANCH_META[branch].glow }} />
                  <span className="text-[10px] font-black tracking-widest mt-1.5 uppercase" style={{ color: isActive ? '#fff' : BRANCH_META[branch].glow }}>
                    {BRANCH_META[branch].name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTENEDOR DEL MAPA TIPO PATH OF EXILE */}
        <div 
          className="flex-1 poe-container rounded-[3rem] border border-white/5 relative overflow-hidden shadow-[inset_0_0_120px_rgba(0,0,0,1)]"
          onMouseDown={(e) => { setIsDragging(true); dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
          onMouseMove={(e) => { if(isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); }}
          onMouseUp={() => setIsDragging(false)}
        >
          {/* Zoom Controls */}
          <div className="absolute right-10 bottom-10 flex flex-col gap-3 z-30">
             <button onClick={() => setZoom(z => Math.min(2, z + 0.2))} className="w-12 h-12 poe-card rounded-full flex items-center justify-center hover:bg-white/10 transition shadow-xl"><ZoomIn size={20}/></button>
             <button onClick={() => setZoom(z => Math.max(0.4, z - 0.2))} className="w-12 h-12 poe-card rounded-full flex items-center justify-center hover:bg-white/10 transition shadow-xl"><ZoomOut size={20}/></button>
          </div>

          {/* Map Content */}
          <div 
            className="w-full h-full flex items-center justify-center"
            style={{ 
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.2, 0, 0.2, 1)'
            }}
          >
            <div className="relative">
              {/* Marca de agua de fondo */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
                <span className="text-[300px] font-black uppercase tracking-tighter">{selectedPath}</span>
              </div>

              {/* Render de Nodos */}
              {activeNodes.map((node: any) => {
                const Icon = node.icon;
                const isBoss = node.kind === "boss";
                const isCompleted = node.status === "completed";
                const isLocked = node.status === "locked";

                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: node.x, top: node.y }}
                  >
                    <button
                      className={`
                        relative flex items-center justify-center rounded-full border-2 transition-all duration-500
                        ${isLocked ? 'grayscale opacity-30 border-white/10' : 'node-active-glow hover:scale-125'}
                      `}
                      style={{ 
                        width: isBoss ? 64 : 42, 
                        height: isBoss ? 64 : 42,
                        backgroundColor: isCompleted ? BRANCH_META[selectedPath].glow : '#0a0a0a',
                        borderColor: isLocked ? 'rgba(255,255,255,0.1)' : BRANCH_META[selectedPath].glow,
                        ['--glow' as any]: BRANCH_META[selectedPath].glow
                      }}
                    >
                      <Icon size={isBoss ? 30 : 18} color={isCompleted ? '#000' : '#fff'} />
                      
                      {/* Aura para Bosses */}
                      {isBoss && !isLocked && (
                        <div className="absolute inset-[-8px] border border-white/10 rounded-full animate-pulse" />
                      )}
                    </button>
                    <p className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[9px] font-bold tracking-widest text-white/40 whitespace-nowrap uppercase">
                      {isBoss ? 'Final Boss' : `Misión ${node.id.split('-')[1]}`}
                    </p>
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
