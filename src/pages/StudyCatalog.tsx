
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Book, Users, Briefcase, Code, Languages, Trophy, Lock } from "lucide-react";

const StudyCatalog = () => {
  const { isAuthenticated, isAdmin, isPremium } = useAuth();
  const navigate = useNavigate();
  const hasPremiumAccess = isAdmin() || isPremium();

  // Si el usuario no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const studyBranches = [
    {
      id: "interview-mastery",
      title: "Dominio de Entrevistas",
      description: "Técnicas avanzadas para destacar en entrevistas de trabajo y conseguir el empleo de tus sueños.",
      icon: Users,
      videoCount: 8,
      isPremium: false,
      category: "Habilidades Profesionales",
      duration: "2-3 horas",
      thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
    },
    {
      id: "cv-workshop",
      title: "Taller de CV Profesional",
      description: "Aprende a crear un CV que destaque y capture la atención de los reclutadores.",
      icon: Book,
      videoCount: 6,
      isPremium: true,
      category: "Desarrollo Profesional",
      duration: "1-2 horas",
      thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: "salary-negotiation",
      title: "Negociación Salarial",
      description: "Estrategias efectivas para negociar tu salario y paquete de beneficios.",
      icon: Briefcase,
      videoCount: 5,
      isPremium: true,
      category: "Habilidades Profesionales",
      duration: "1.5 horas",
      thumbnail: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: "technical-skills",
      title: "Habilidades Técnicas",
      description: "Fundamentos de programación y tecnología para el mercado laboral actual.",
      icon: Code,
      videoCount: 12,
      isPremium: true,
      category: "Tecnología",
      duration: "4-5 horas",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: "english-professional",
      title: "Inglés Profesional",
      description: "Mejora tu inglés para comunicación empresarial y oportunidades internacionales.",
      icon: Languages,
      videoCount: 10,
      isPremium: true,
      category: "Idiomas",
      duration: "3-4 horas",
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    },
    {
      id: "leadership",
      title: "Liderazgo y Gestión",
      description: "Desarrolla habilidades de liderazgo para avanzar en tu carrera profesional.",
      icon: Trophy,
      videoCount: 7,
      isPremium: true,
      category: "Liderazgo",
      duration: "2-3 horas",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
    }
  ];

  const handleBranchSelect = (branchId: string, isPremium: boolean) => {
    if (isPremium && !hasPremiumAccess) {
      // Redirect to checkout for premium access
      navigate('/checkout');
    } else {
      // Navigate to training materials with the selected branch
      navigate(`/training-materials?branch=${branchId}`);
    }
  };

  const categories = Array.from(new Set(studyBranches.map(branch => branch.category)));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow bg-gray-50">
        {/* Header Section */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Catálogo de Estudios - Academia
              </h1>
              <p className="text-lg text-gray-600">
                Explora nuestras ramas de estudio especializadas. Cada rama contiene videos formativos 
                diseñados para desarrollar habilidades específicas y impulsar tu carrera profesional.
              </p>
            </div>
          </div>
        </div>

        {/* Catalog Section */}
        <div className="container mx-auto px-4 py-8">
          {categories.map(category => (
            <div key={category} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {studyBranches
                  .filter(branch => branch.category === category)
                  .map((branch) => {
                    const isLocked = branch.isPremium && !hasPremiumAccess;
                    
                    return (
                      <Card 
                        key={branch.id} 
                        className={`transition-all duration-300 hover:shadow-lg cursor-pointer ${
                          isLocked ? 'opacity-75' : ''
                        }`}
                        onClick={() => handleBranchSelect(branch.id, branch.isPremium)}
                      >
                        <div className="relative">
                          <div 
                            className="h-48 bg-cover bg-center rounded-t-lg"
                            style={{ backgroundImage: `url(${branch.thumbnail})` }}
                          >
                            <div className="absolute inset-0 bg-black bg-opacity-40 rounded-t-lg flex items-center justify-center">
                              <branch.icon size={48} className="text-white" />
                              {isLocked && (
                                <Lock size={24} className="text-white absolute top-4 right-4" />
                              )}
                            </div>
                          </div>
                        </div>
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-lg">{branch.title}</CardTitle>
                            {branch.isPremium && (
                              <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
                                Premium
                              </span>
                            )}
                          </div>
                          <CardDescription>{branch.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm text-gray-600">
                              <span>{branch.videoCount} videos</span>
                              <span>{branch.duration}</span>
                            </div>
                            <Button 
                              className="w-full" 
                              variant={isLocked ? "outline" : "default"}
                            >
                              {isLocked ? (
                                <>
                                  <Lock size={16} className="mr-2" />
                                  Desbloquear Contenido
                                </>
                              ) : (
                                "Ver Videos"
                              )}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default StudyCatalog;
