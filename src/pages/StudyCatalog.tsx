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

// --- CONFIGURACIÓN DE RUTAS ---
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

// --- COMPONENTE PRINCIPAL ---
const StudyCatalog = () => {
  const { isAuthenticated } = useAuth();
  
  // Estado de los nodos (Recuperado de tu lógica anterior)
  const [nodes, setNodes] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    // Aquí asumo que tienes tu función createNodes() o similar para los datos iniciales
    return raw ? JSON.parse(raw) : []; 
  });

  const [selectedPath, setSelectedPath] = useState<BranchKey>("hunter");
  const [zoom, setZoom] = useState(0.8);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // Sincronización con LocalStorage
  useEffect(() => {
    if (nodes.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes));
    }
  }, [nodes]);

  // Filtrado de nodos y conexiones para la vista PoE
  const activeNodes = useMemo(() => nodes.filter((n: any) => n.branch === selectedPath), [nodes, selectedPath]);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col font-sans overflow-hidden">
      {/* Estilos PoE Custom */}
      <style>{`
        .poe-bg {
          background-color: #050505;
          background-image: 
            radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0);
          background-size: 32px 32px;
        }
        .node-glow {
          filter: drop-shadow(0 0 12px var(--glow-color));
        }
        .connection-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw 2s forwards ease-in-out;
        }
        @keyframes draw { to { stroke-dashoffset: 0; } }
      `}</style>

      <Navbar />

      <main className="flex-1 flex flex-col p-6 relative">
        {/* ENCABEZADO: Título a la izquierda, Selector a la derecha (Imagen 1 & 3) */}
        <div className="flex justify-between items-start mb-6 z-10">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-white uppercase">Árbol de Progreso</h1>
            <p className="text-slate-500 text-[10px] tracking-[0.4em] font-bold mt-1">
              PROGRESS HEATMAP • GLOBAL NETWORK
            </p>
          </div>

          {/* Selector de Rutas - Posicionado según imagen_d88b06.png */}
          <div className="flex bg-black/40 backdrop-blur-md p-1.5 rounded-xl border border-white/10 shadow-2xl">
            {BRANCHES.map((branch) => {
              const Icon = BRANCH_META[branch].icon;
              const isActive = selectedPath === branch;
              return (
                <button
                  key={branch}
                  onClick={() => setSelectedPath(branch)}
                  className={`flex flex-col items-center justify-center w-20 py-2 rounded-lg transition-all duration-300 ${
                    isActive ? 'bg-white/10 ring-1 ring-white/20 shadow-inner' : 'opacity-30 hover:opacity-100'
                  }`}
                >
                  <Icon size={18} style={{ color: BRANCH_META[branch].glow }} className={isActive ? 'node-glow' : ''} />
                  <span className="text-[9px] font-black tracking-widest mt-1" style={{ color: isActive ? '#fff' : BRANCH_META[branch].glow }}>
                    {BRANCH_META[branch].name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ÁREA DEL MAPA (Estética PoE) */}
        <div 
          className="flex-1 poe-bg rounded-[2.5rem] border border-white/5 relative overflow-hidden shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]"
          onMouseDown={(e) => { 
            setIsDragging(true); 
            dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }; 
          }}
          onMouseMove={(e) => { 
            if (isDragging) setPan({ x: e.clientX - dragStart.current.x, y: e.clientY - dragStart.current.y }); 
          }}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
        >
          {/* Controles de navegación */}
          <div className="absolute left-6 top-6 flex flex-col gap-2 z-20">
             <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="w-9 h-9 bg-black/80 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition"><ZoomIn size={16}/></button>
             <button onClick={() => setZoom(z => Math.max(0.3, z - 0.1))} className="w-9 h-9 bg-black/80 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition"><ZoomOut size={16}/></button>
             <button onClick={() => { setPan({x:0, y:0}); setZoom(0.8); }} className="w-9 h-9 bg-black/80 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition"><MapIcon size={16}/></button>
          </div>

          {/* Lienzo de Nodos */}
          <div 
            className="w-full h-full"
            style={{ 
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 0.15s ease-out',
              transformOrigin: 'center'
            }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              
              {/* Texto de Fondo Dinámico */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-white/[0.02] text-[15vw] font-black uppercase tracking-[0.2em]">
                  {selectedPath}
                </span>
              </div>

              {/* Renderizado de Nodos y Conexiones */}
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <defs>
                  <filter id="poe-glow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>
                {/* Aquí se dibujan las líneas de conexión (Lógica de tu código anterior) */}
              </svg>

              {/* Mapeo Real de Nodos */}
              <div className="relative">
                {activeNodes.map((node: any) => {
                  const Icon = node.icon;
                  return (
                    <button
                      key={node.id}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 rounded-full border-2 flex items-center justify-center
                        ${node.status === 'locked' ? 'opacity-20 grayscale' : 'hover:scale-110 cursor-pointer shadow-lg'}
                      `}
                      style={{
                        left: node.x, 
                        top: node.y,
                        width: node.kind === 'boss' ? 50 : 35,
                        height: node.kind === 'boss' ? 50 : 35,
                        borderColor: BRANCH_META[selectedPath].glow,
                        backgroundColor: node.status === 'completed' ? BRANCH_META[selectedPath].glow : '#0a0a0a',
                        boxShadow: node.status !== 'locked' ? `0 0 20px ${BRANCH_META[selectedPath].glow}40` : 'none'
                      }}
                    >
                      <Icon size={node.kind === 'boss' ? 24 : 16} color={node.status === 'completed' ? '#000' : '#fff'} />
                    </button>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default StudyCatalog;
