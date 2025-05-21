import { useState, useEffect } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Home, Lock, ArrowLeft, ShoppingCart } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

// Interface for video materials
interface VideoMaterial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  level: number;
  duration: string;
  thumbnail?: string;
}

const TrainingMaterials = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, updateUserStatus } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedVideo, setSelectedVideo] = useState<VideoMaterial | null>(null);
  const [videoList, setVideoList] = useState<VideoMaterial[]>([]);
  const [levels, setLevels] = useState<number[]>([]);
  const [showPremiumDialog, setShowPremiumDialog] = useState(false);
  const [completedVideo, setCompletedVideo] = useState<string | null>(null);

  // Verifica si el usuario tiene acceso premium
  const hasPremiumAccess = user?.isAdmin || user?.isPremium;

  useEffect(() => {
    // Load videos from localStorage (those uploaded by admin)
    const adminUploadedVideos = localStorage.getItem("adminUploadedVideos");
    const parsedAdminVideos = adminUploadedVideos ? JSON.parse(adminUploadedVideos) : [];

    // Mock data for videos if needed
    const mockVideos: VideoMaterial[] = [
      {
        id: "1",
        title: "Introducción a las Entrevistas",
        description: "Este video cubre los fundamentos de cómo prepararse para una entrevista de trabajo.",
        videoUrl: "/videos/intro-interview.mp4", 
        level: 1,
        duration: "15:20",
        thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      },
      {
        id: "2",
        title: "Preguntas Comunes en Entrevistas",
        description: "Aprende a responder las preguntas más frecuentes en entrevistas de trabajo.",
        videoUrl: "/videos/common-questions.mp4",
        level: 1,
        duration: "18:45",
        thumbnail: "https://images.unsplash.com/photo-1573497161161-c3e73707e25c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      },
      {
        id: "3",
        title: "Técnicas Avanzadas de Entrevista",
        description: "Estrategias avanzadas para destacar en entrevistas competitivas.",
        videoUrl: "/videos/advanced-techniques.mp4",
        level: 2,
        duration: "22:10",
        thumbnail: "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
      {
        id: "4",
        title: "Negociación Salarial",
        description: "Cómo negociar efectivamente tu salario y beneficios.",
        videoUrl: "/videos/salary-negotiation.mp4",
        level: 3,
        duration: "19:30",
        thumbnail: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      },
    ];
    
    // Use admin videos if available, otherwise fall back to mock videos if there are no admin videos
    const combinedVideos = parsedAdminVideos.length > 0 ? parsedAdminVideos : mockVideos;
    setVideoList(combinedVideos);
    
    // Extract unique levels and sort them - Fix the type error by ensuring we have a number array
    const uniqueLevels = Array.from(
      new Set(combinedVideos.map(video => video.level))
    ).sort((a, b) => Number(a) - Number(b)) as number[];
    
    setLevels(uniqueLevels);
    
    // Set default selected video from level 1
    if (combinedVideos.length > 0) {
      const levelOneVideos = combinedVideos.filter(video => video.level === 1);
      if (levelOneVideos.length > 0) {
        setSelectedVideo(levelOneVideos[0]);
      }
    }

    // Update completed levels
    if (localStorage.getItem("completedVideos")) {
      const completedVideos = JSON.parse(localStorage.getItem("completedVideos") || "[]");
      if (completedVideos.length > 0 && user) {
        updateUserStatus({ completedLevels: [1] });
      }
    }
  }, [updateUserStatus, user]);

  // Si el usuario no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const filteredVideos = videoList.filter(video => video.level === selectedLevel);

  // Función para verificar acceso al nivel seleccionado
  const handleLevelSelect = (level: number) => {
    if (level === 1 || hasPremiumAccess) {
      setSelectedLevel(level);
      const videosForLevel = videoList.filter(v => v.level === level);
      if (videosForLevel.length > 0) {
        setSelectedVideo(videosForLevel[0]);
      } else {
        setSelectedVideo(null);
      }
    } else {
      // Mostrar diálogo premium si intenta acceder a niveles premium
      setShowPremiumDialog(true);
    }
  };

  // Función para manejar cuando un video termina
  const handleVideoEnd = () => {
    if (selectedVideo) {
      // Guardar ID del video como completado
      let completedVideos = JSON.parse(localStorage.getItem("completedVideos") || "[]");
      if (!completedVideos.includes(selectedVideo.id)) {
        completedVideos.push(selectedVideo.id);
        localStorage.setItem("completedVideos", JSON.stringify(completedVideos));
        
        // Verificar si ha completado todos los videos del nivel 1
        const level1Videos = videoList.filter(v => v.level === 1);
        const completedLevel1 = level1Videos.every(v => completedVideos.includes(v.id));
        
        if (completedLevel1 && !hasPremiumAccess) {
          setCompletedVideo(selectedVideo.id);
          setTimeout(() => {
            setShowPremiumDialog(true);
          }, 500);
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow flex flex-col md:flex-row">
        {/* Sidebar for video navigation */}
        <div className="w-full md:w-80 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Material Formativo</h2>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate(-1)}
                >
                  <ArrowLeft size={16} className="mr-2" />
                  Volver
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to="/training">
                    <Home size={16} className="mr-2" />
                    Inicio
                  </Link>
                </Button>
              </div>
            </div>
            
            {/* Level selection */}
            <div className="mb-4">
              <h3 className="text-sm font-medium mb-2">Niveles</h3>
              <div className="flex flex-wrap gap-2">
                {levels.map(level => (
                  <Button
                    key={level}
                    variant={selectedLevel === level ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleLevelSelect(level)}
                    className={level > 1 && !hasPremiumAccess ? "relative" : ""}
                  >
                    Nivel {level}
                    {level > 1 && !hasPremiumAccess && (
                      <Lock size={12} className="ml-1 text-amber-500" />
                    )}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Video list */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Videos de Nivel {selectedLevel}</h3>
              {filteredVideos.length > 0 ? (
                filteredVideos.map(video => {
                  const isPremiumVideo = video.level > 1;
                  const isLocked = isPremiumVideo && !hasPremiumAccess;
                  
                  return (
                    <div
                      key={video.id}
                      onClick={() => isLocked ? setShowPremiumDialog(true) : setSelectedVideo(video)}
                      className={`p-3 rounded-lg cursor-pointer transition ${
                        selectedVideo?.id === video.id
                          ? "bg-primary/10 border border-primary/20"
                          : "hover:bg-gray-100"
                      } ${isLocked ? "opacity-60" : ""}`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-16 h-12 rounded bg-cover bg-center flex items-center justify-center relative"
                          style={
                            video.thumbnail
                              ? { backgroundImage: `url(${video.thumbnail})` }
                              : { backgroundColor: "rgba(0,0,0,0.1)" }
                          }
                        >
                          {isLocked ? (
                            <Lock size={16} className="text-white drop-shadow" />
                          ) : (
                            <Play size={16} className="text-white drop-shadow" />
                          )}
                        </div>
                        <div className="flex-grow overflow-hidden">
                          <h4 className="font-medium text-sm truncate">{video.title}</h4>
                          <p className="text-xs text-gray-500">{video.duration}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-gray-500 py-4 text-center">
                  No hay videos disponibles para este nivel.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-grow p-4 md:p-8">
          {selectedVideo ? (
            <div className="max-w-4xl mx-auto">
              <div className="bg-black rounded-lg overflow-hidden mb-4 relative">
                {/* Video player with security measures */}
                <video
                  className="w-full aspect-video"
                  src={selectedVideo.videoUrl}
                  controls
                  controlsList="nodownload"
                  onContextMenu={(e) => e.preventDefault()}
                  onEnded={handleVideoEnd}
                >
                  Your browser does not support the video tag.
                </video>
                
                {/* Security overlay notice */}
                <div className="absolute bottom-0 right-0 bg-black/70 text-white text-xs px-2 py-1 rounded-tl flex items-center">
                  <Lock size={12} className="mr-1" />
                  Reproducción segura
                </div>
              </div>
              
              <h1 className="text-2xl font-bold mb-2">{selectedVideo.title}</h1>
              <p className="text-sm text-gray-500 mb-4">
                Nivel {selectedVideo.level} • {selectedVideo.duration}
              </p>
              <Card>
                <CardContent className="pt-6">
                  <h2 className="font-semibold mb-2">Descripción</h2>
                  <p className="text-gray-700">{selectedVideo.description}</p>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500">Selecciona un video para comenzar.</p>
            </div>
          )}
        </div>
      </div>

      {/* Premium Access Dialog */}
      <Dialog open={showPremiumDialog} onOpenChange={setShowPremiumDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl">¡Desbloquea Todo el Contenido!</DialogTitle>
            <DialogDescription className="text-center pt-2">
              {completedVideo ? (
                <div className="mb-4">
                  <div className="bg-green-100 text-green-800 p-3 rounded-md mb-4">
                    ¡Felicidades! Has completado el Nivel 1. Desbloquea niveles avanzados para seguir aprendiendo.
                  </div>
                </div>
              ) : (
                <span>Para acceder a material formativo avanzado</span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-2">Plan Premium</h3>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <div className="bg-green-500 rounded-full p-1 mr-2">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                    </svg>
                  </div>
                  Acceso a todos los niveles de formación
                </li>
                <li className="flex items-center">
                  <div className="bg-green-500 rounded-full p-1 mr-2">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                    </svg>
                  </div>
                  Material formativo exclusivo
                </li>
                <li className="flex items-center">
                  <div className="bg-green-500 rounded-full p-1 mr-2">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                    </svg>
                  </div>
                  Certificados de finalización
                </li>
              </ul>
              <p className="text-2xl font-bold mb-4">$29.99</p>
            </div>
          </div>
          
          <DialogFooter className="sm:justify-center">
            <Button
              onClick={() => {
                setShowPremiumDialog(false);
                navigate('/checkout');
              }}
              className="w-full sm:w-auto"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Comprar Ahora
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default TrainingMaterials;
