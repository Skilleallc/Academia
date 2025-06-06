import { useState, useEffect } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import VideoPlayer from "@/components/training/VideoPlayer";
import VideoSidebar from "@/components/training/VideoSidebar";
import PremiumDialog from "@/components/training/PremiumDialog";
import { VideoMaterial } from "@/components/training/VideoTypes";

const TrainingMaterials = () => {
  const { isAuthenticated, user, updateUserStatus } = useAuth();
  const [searchParams] = useSearchParams();
  const selectedBranch = searchParams.get('branch');
  
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedVideo, setSelectedVideo] = useState<VideoMaterial | null>(null);
  const [videoList, setVideoList] = useState<VideoMaterial[]>([]);
  const [levels, setLevels] = useState<number[]>([]);
  const [showPremiumDialog, setShowPremiumDialog] = useState(false);
  const [completedVideo, setCompletedVideo] = useState<string | null>(null);

  // Branch information for display
  const branchInfo = {
    "interview-mastery": {
      title: "Dominio de Entrevistas",
      description: "Técnicas avanzadas para destacar en entrevistas de trabajo"
    },
    "cv-workshop": {
      title: "Taller de CV Profesional", 
      description: "Aprende a crear un CV que destaque"
    },
    "salary-negotiation": {
      title: "Negociación Salarial",
      description: "Estrategias efectivas para negociar tu salario"
    },
    "technical-skills": {
      title: "Habilidades Técnicas",
      description: "Fundamentos de programación y tecnología"
    },
    "english-professional": {
      title: "Inglés Profesional", 
      description: "Mejora tu inglés para comunicación empresarial"
    },
    "leadership": {
      title: "Liderazgo y Gestión",
      description: "Desarrolla habilidades de liderazgo"
    }
  };

  const currentBranch = selectedBranch ? branchInfo[selectedBranch] : null;

  // Verifica si el usuario tiene acceso premium
  const hasPremiumAccess = user?.isAdmin || user?.isPremium;

  useEffect(() => {
    // Load videos from localStorage (those uploaded and published by admin)
    const adminUploadedVideos = localStorage.getItem("adminUploadedVideos");
    const parsedAdminVideos = adminUploadedVideos ? JSON.parse(adminUploadedVideos) : [];
    
    // Filter only published videos for regular users, but show all videos to admins
    const visibleVideos = user?.isAdmin 
      ? parsedAdminVideos 
      : parsedAdminVideos.filter((video: VideoMaterial) => video.isPublished === true);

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
        isPublished: true,
      },
      {
        id: "2",
        title: "Preguntas Comunes en Entrevistas",
        description: "Aprende a responder las preguntas más frecuentes en entrevistas de trabajo.",
        videoUrl: "/videos/common-questions.mp4",
        level: 1,
        duration: "18:45",
        thumbnail: "https://images.unsplash.com/photo-1573497161161-c3e73707e25c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
        isPublished: true,
      },
      {
        id: "3",
        title: "Técnicas Avanzadas de Entrevista",
        description: "Estrategias avanzadas para destacar en entrevistas competitivas.",
        videoUrl: "/videos/advanced-techniques.mp4",
        level: 2,
        duration: "22:10",
        thumbnail: "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
        isPublished: true,
      },
      {
        id: "4",
        title: "Negociación Salarial",
        description: "Cómo negociar efectivamente tu salario y beneficios.",
        videoUrl: "/videos/salary-negotiation.mp4",
        level: 3,
        duration: "19:30",
        thumbnail: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
        isPublished: true,
      },
    ];
    
    // Use admin videos if available, otherwise fall back to mock videos
    // For regular users: only show published admin videos, or mock videos if no admin videos
    // For admins: show all admin videos, or mock videos if no admin videos
    const combinedVideos = visibleVideos.length > 0 ? visibleVideos : mockVideos;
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

      {/* Branch Header if branch is selected */}
      {currentBranch && (
        <div className="bg-primary text-white py-8">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold mb-2">{currentBranch.title}</h1>
            <p className="text-primary-foreground/90">{currentBranch.description}</p>
          </div>
        </div>
      )}

      <div className="flex-grow flex flex-col md:flex-row">
        {/* Sidebar for video navigation */}
        <VideoSidebar
          videoList={videoList}
          levels={levels}
          selectedLevel={selectedLevel}
          selectedVideo={selectedVideo}
          hasPremiumAccess={hasPremiumAccess}
          onLevelSelect={handleLevelSelect}
          onVideoSelect={(video) => setSelectedVideo(video)}
          onShowPremiumDialog={() => setShowPremiumDialog(true)}
        />

        {/* Main content area */}
        <div className="flex-grow p-4 md:p-8">
          <VideoPlayer
            selectedVideo={selectedVideo}
            onVideoEnd={handleVideoEnd}
          />
        </div>
      </div>

      {/* Premium Access Dialog */}
      <PremiumDialog
        open={showPremiumDialog}
        onOpenChange={setShowPremiumDialog}
        completedVideo={completedVideo}
      />

      <Footer />
    </div>
  );
};

export default TrainingMaterials;
