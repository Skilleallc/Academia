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

// --- TIPOS Y CONSTANTES (Sin cambios para no romper lógica) ---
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

// ... (Aquí irían las coordenadas PATH_COORDS y NODE_META que ya tienes) ...
// Nota: Usa las coordenadas que ya tienes definidas en tu archivo actual.

const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  const [selectedPath, setSelectedPath] = useState<BranchKey>("hunter");
  const [zoom, setZoom] = useState(0.8);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col font-sans overflow-hidden">
      <style>{`
        .poe-bg {
          background-image: 
            radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0),
            radial-gradient(circle at 50% 50%, #1a1a1a 0%, #050505 100%);
          background-size: 40px 40px, 100% 100%;
        }
        .poe-line {
          stroke-width: 3;
          stroke-linecap: round;
          filter: drop-shadow(0 0 8px rgba(255,255,255,0.1));
        }
        .path-button-active {
          border: 2px solid var(--glow);
          box-shadow: 0 0 15px var(--glow);
          background: rgba(255,255,255,0.05);
        }
      `}</style>

      <Navbar />

      <main className="flex-1 flex flex-col p-6 relative">
        {/* TÍTULO Y SELECTOR SUPERIOR (Imagen 1 recuperada) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 z-10">
          <div>
            <h1 className="text-5xl font-black tracking-tighter text-white">Evolution Map</h1>
            <p className="text-slate-500 text-xs tracking-[0.3em] font-bold mt-1">
              PROGRESS HEATMAP • GLOBAL NETWORK
            </p>
          </div>

          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
            {BRANCHES.map((branch) => (
              <button
                key={branch}
                onClick={() => setSelectedPath(branch)}
                className={`flex flex-col items-center justify-center w-24 py-3 rounded-xl transition-all ${
                  selectedPath === branch ? 'bg-white/10 border border-white/20' : 'opacity-40 hover:opacity-100'
                }`}
                style={{ '--glow': BRANCH_META[branch].glow } as any}
              >
                <div 
                  className="p-2 rounded-lg mb-1"
                  style={{ backgroundColor: selectedPath === branch ? BRANCH_META[branch].glow + '20' : 'transparent' }}
                >
                  {(() => { const Icon = BRANCH_META[branch].icon; return <Icon size={20} style={{ color: BRANCH_META[branch].glow }} />; })()}
                </div>
                <span className="text-[10px] font-black tracking-widest">{BRANCH_META[branch].name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* CONTENEDOR DEL MAPA TIPO POE */}
        <div className="flex-1 poe-bg rounded-[3rem] border border-white/5 relative overflow-hidden cursor-move shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]">
          {/* Controles flotantes */}
          <div className="absolute left-8 top-8 flex flex-col gap-2 z-20">
             <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="w-10 h-10 bg-black/60 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition"><ZoomIn size={18}/></button>
             <button onClick={() => setZoom(z => Math.max(0.4, z - 0.1))} className="w-10 h-10 bg-black/60 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition"><ZoomOut size={18}/></button>
             <button onClick={() => {setPan({x:0, y:0}); setZoom(0.8);}} className="w-10 h-10 bg-black/60 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition"><MapIcon size={18}/></button>
          </div>

          {/* Área de dibujo del Mapa */}
          <div 
            className="w-full h-full flex items-center justify-center"
            onMouseDown={(e) => { setIsDragging(true); dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; }}
            onMouseMove={(e) => { if(isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); }}
            onMouseUp={() => setIsDragging(false)}
          >
            <div 
              style={{ 
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transition: isDragging ? 'none' : 'transform 0.1s ease-out'
              }}
              className="relative w-[1000px] h-[1000px]"
            >
              {/* Aquí van los SVG de las líneas y los botones de los nodos que ya definimos */}
              {/* Usa el mismo mapeo de nodos que tenías en el código anterior */}
              <p className="text-white/20 absolute inset-0 flex items-center justify-center pointer-events-none uppercase tracking-[1em] text-9xl font-black">
                {selectedPath}
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default StudyCatalog;
