
import { useState, useEffect } from "react";
import { VideoMaterial } from "@/components/training/VideoTypes";

interface BranchInfo {
  title: string;
  description: string;
}

export const useBranchInfo = (selectedBranch: string | null) => {
  const branchInfo: Record<string, BranchInfo> = {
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

  return selectedBranch ? branchInfo[selectedBranch] : null;
};

export const useTrainingVideos = (selectedBranch: string | null, isAdmin: boolean) => {
  const [videoList, setVideoList] = useState<VideoMaterial[]>([]);

  useEffect(() => {
    const adminUploadedVideos = localStorage.getItem("adminUploadedVideos");
    const parsedAdminVideos = adminUploadedVideos ? JSON.parse(adminUploadedVideos) : [];
    
    let filteredVideos = parsedAdminVideos;
    if (selectedBranch) {
      filteredVideos = parsedAdminVideos.filter((video: VideoMaterial) => video.branch === selectedBranch);
    }
    
    const visibleVideos = isAdmin 
      ? filteredVideos 
      : filteredVideos.filter((video: VideoMaterial) => video.isPublished === true);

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
    
    let finalVideos = visibleVideos;
    if (finalVideos.length === 0 && selectedBranch && mockVideosByBranch[selectedBranch]) {
      finalVideos = mockVideosByBranch[selectedBranch];
    } else if (finalVideos.length === 0 && !selectedBranch) {
      finalVideos = Object.values(mockVideosByBranch).flat();
    }
    
    setVideoList(finalVideos);
  }, [selectedBranch, isAdmin]);

  return videoList;
};
