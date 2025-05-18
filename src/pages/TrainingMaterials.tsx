
import { useState, useEffect } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Home, Lock, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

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
  const { isAuthenticated } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedVideo, setSelectedVideo] = useState<VideoMaterial | null>(null);
  const [videoList, setVideoList] = useState<VideoMaterial[]>([]);
  const [levels, setLevels] = useState<number[]>([]);

  // In a real app, fetch videos from your backend
  useEffect(() => {
    // Attempt to load videos from localStorage (those uploaded by admin)
    const adminUploadedVideos = localStorage.getItem("adminUploadedVideos");
    const parsedAdminVideos = adminUploadedVideos ? JSON.parse(adminUploadedVideos) : [];

    // Mock data for videos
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
    
    // Combine mock videos with admin videos
    const combinedVideos = [...mockVideos, ...parsedAdminVideos];
    setVideoList(combinedVideos);
    
    // Extract unique levels
    const uniqueLevels = Array.from(new Set(combinedVideos.map(video => video.level))).sort();
    setLevels(uniqueLevels);
    
    // Set default selected video
    if (combinedVideos.length > 0) {
      const levelOneVideos = combinedVideos.filter(video => video.level === 1);
      if (levelOneVideos.length > 0) {
        setSelectedVideo(levelOneVideos[0]);
      }
    }
  }, []);

  // If user is not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const filteredVideos = videoList.filter(video => video.level === selectedLevel);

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
                    onClick={() => setSelectedLevel(level)}
                  >
                    Nivel {level}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Video list */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Videos de Nivel {selectedLevel}</h3>
              {filteredVideos.length > 0 ? (
                filteredVideos.map(video => (
                  <div
                    key={video.id}
                    onClick={() => setSelectedVideo(video)}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      selectedVideo?.id === video.id
                        ? "bg-primary/10 border border-primary/20"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-16 h-12 rounded bg-cover bg-center flex items-center justify-center"
                        style={
                          video.thumbnail
                            ? { backgroundImage: `url(${video.thumbnail})` }
                            : { backgroundColor: "rgba(0,0,0,0.1)" }
                        }
                      >
                        <Play size={16} className="text-white drop-shadow" />
                      </div>
                      <div className="flex-grow overflow-hidden">
                        <h4 className="font-medium text-sm truncate">{video.title}</h4>
                        <p className="text-xs text-gray-500">{video.duration}</p>
                      </div>
                    </div>
                  </div>
                ))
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

      <Footer />
    </div>
  );
};

export default TrainingMaterials;
