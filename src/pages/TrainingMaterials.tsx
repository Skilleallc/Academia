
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
  
  const [selectedVideo, setSelectedVideo] = useState<VideoMaterial | null>(null);
  const [videoList, setVideoList] = useState<VideoMaterial[]>([]);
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
  const hasPremiumAccess = user?.isAdmin || user?.isPremium;

  useEffect(() => {
    // Load videos from localStorage (those uploaded and published by admin)
    const adminUploadedVideos = localStorage.getItem("adminUploadedVideos");
    const parsedAdminVideos = adminUploadedVideos ? JSON.parse(adminUploadedVideos) : [];
    
    // Filter videos by branch if selected
    let filteredVideos = parsedAdminVideos;
    if (selectedBranch) {
      filteredVideos = parsedAdminVideos.filter((video: VideoMaterial) => video.branch === selectedBranch);
    }
    
    // Filter only published videos for regular users, but show all videos to admins
    const visibleVideos = user?.isAdmin 
      ? filteredVideos 
      : filteredVideos.filter((video: VideoMaterial) => video.isPublished === true);

    // Mock data for videos if needed (organized by branch)
    const mockVideosByBranch = {
      "interview-mastery": [
        {
          id: "1",
          title: "Introducción a las Entrevistas",
          description: "Este video cubre los fundamentos de cómo prepararse para una entrevista de trabajo.",
          videoUrl: "/videos/intro-interview.mp4", 
          duration: "15:20",
          thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
          isPublished: true,
          branch: "interview-mastery",
          order: 1
        },
        {
          id: "2",
          title: "Preguntas Comunes en Entrevistas",
          description: "Aprende a responder las preguntas más frecuentes en entrevistas de trabajo.",
          videoUrl: "/videos/common-questions.mp4",
          duration: "18:45",
          thumbnail: "https://images.unsplash.com/photo-1573497161161-c3e73707e25c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
          isPublished: true,
          branch: "interview-mastery",
          order: 2
        },
        {
          id: "3",
          title: "Técnicas Avanzadas de Entrevista",
          description: "Estrategias avanzadas para destacar en entrevistas competitivas.",
          videoUrl: "/videos/advanced-techniques.mp4",
          duration: "22:10",
          thumbnail: "https://images.unsplash.com/photo-1542744094-3a31f272c490?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          isPublished: true,
          branch: "interview-mastery",
          order: 3
        }
      ],
      "english-professional": [
        {
          id: "4",
          title: "Business English Fundamentals",
          description: "Fundamentos del inglés empresarial para comunicación profesional.",
          videoUrl: "/videos/business-english.mp4",
          duration: "25:30",
          thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          isPublished: true,
          branch: "english-professional",
          order: 1
        }
      ],
      "technical-skills": [
        {
          id: "5",
          title: "Introducción a la Programación",
          description: "Conceptos básicos de programación y desarrollo de software.",
          videoUrl: "/videos/programming-intro.mp4",
          duration: "30:15",
          thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
          isPublished: true,
          branch: "technical-skills",
          order: 1
        }
      ]
    };
    
    // Use admin videos if available, otherwise fall back to mock videos for the selected branch
    let finalVideos = visibleVideos;
    if (finalVideos.length === 0 && selectedBranch && mockVideosByBranch[selectedBranch]) {
      finalVideos = mockVideosByBranch[selectedBranch];
    } else if (finalVideos.length === 0 && !selectedBranch) {
      // Show all mock videos if no branch is selected and no admin videos
      finalVideos = Object.values(mockVideosByBranch).flat();
    }
    
    setVideoList(finalVideos);
    
    // Set default selected video (first video)
    if (finalVideos.length > 0) {
      const sortedVideos = finalVideos.sort((a, b) => (a.order || 0) - (b.order || 0));
      setSelectedVideo(sortedVideos[0]);
    }

    // Update completed videos
    if (localStorage.getItem("completedVideos")) {
      const completedVideos = JSON.parse(localStorage.getItem("completedVideos") || "[]");
      if (completedVideos.length > 0 && user) {
        updateUserStatus({ completedLevels: [1] });
      }
    }
  }, [updateUserStatus, user, selectedBranch]);

  // Si el usuario no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Función para manejar cuando un video termina
  const handleVideoEnd = () => {
    if (selectedVideo) {
      // Guardar ID del video como completado
      let completedVideos = JSON.parse(localStorage.getItem("completedVideos") || "[]");
      if (!completedVideos.includes(selectedVideo.id)) {
        completedVideos.push(selectedVideo.id);
        localStorage.setItem("completedVideos", JSON.stringify(completedVideos));
        
        // Show premium dialog if user completed first video and doesn't have premium access
        const videoIndex = videoList.findIndex(v => v.id === selectedVideo.id);
        if (videoIndex === 0 && !hasPremiumAccess) {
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
          selectedVideo={selectedVideo}
          hasPremiumAccess={hasPremiumAccess}
          onVideoSelect={(video) => setSelectedVideo(video)}
          onShowPremiumDialog={() => setShowPremiumDialog(true)}
          currentBranch={currentBranch}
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
