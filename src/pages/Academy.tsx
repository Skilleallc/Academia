
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Book, BookOpen, GraduationCap, School, Users, Play, Clock, CheckCircle, Star, Award, Layers } from "lucide-react";

const AcademyPage = () => {
  const { isAuthenticated } = useAuth();
  const academyTarget = isAuthenticated ? "/study-catalog" : "/login?redirect=/study-catalog";
  const programs = [
    {
      id: "english-professional",
      title: "Inglés Profesional",
      description: "Entrenamiento intensivo de inglés enfocado en comunicación empresarial y profesional.",
      duration: "12 semanas",
      icon: Book,
      isPremium: true,
      moduleCount: 10,
      level: "Intermedio a Avanzado",
      rating: 4.8,
      students: "1.2k",
      instructor: "María Fernanda Ruiz",
      certificate: "Certificado profesional",
      features: [
        "Vocabulario empresarial y terminología",
        "Correos electrónicos y escritura profesional", 
        "Presentaciones y hablar en público",
        "Habilidades lingüísticas para entrevistas de trabajo"
      ],
      skills: ["Comunicación ejecutiva", "Business English", "Presentaciones"],
      modules: [
        {
          title: "Fundamentos de Comunicación Empresarial",
          description: "Aprende el vocabulario esencial y las estructuras básicas para comunicarte efectivamente en el entorno empresarial.",
          duration: "45 min",
          lessons: 3
        },
        {
          title: "Escritura Profesional",
          description: "Domina la redacción de correos electrónicos, informes y documentos empresariales con estilo profesional.",
          duration: "60 min", 
          lessons: 4
        },
        {
          title: "Presentaciones Efectivas",
          description: "Desarrolla habilidades para crear y entregar presentaciones impactantes en inglés.",
          duration: "50 min",
          lessons: 3
        }
      ],
      courses: [
        {
          title: "Fundamentos de Business English",
          weeks: 3,
          lessons: 12
        },
        {
          title: "Escritura y Comunicación Profesional",
          weeks: 4,
          lessons: 14
        },
        {
          title: "Presentaciones y Negotiation Skills",
          weeks: 5,
          lessons: 16
        }
      ]
    },
    {
      id: "technical-skills",
      title: "Desarrollo de Habilidades Técnicas",
      description: "Desarrolla habilidades técnicas demandadas que te hacen más atractivo para los empleadores.",
      duration: "16 semanas",
      icon: GraduationCap,
      isPremium: true,
      moduleCount: 12,
      level: "Principiante a Intermedio",
      rating: 4.7,
      students: "980",
      instructor: "Carlos Méndez",
      certificate: "Certificado de habilidades técnicas",
      features: [
        "Fundamentos de programación",
        "Conceptos básicos de análisis de datos",
        "Habilidades de marketing digital",
        "Metodologías de gestión de proyectos"
      ],
      skills: ["Programación", "Data insights", "Marketing digital"],
      modules: [
        {
          title: "Introducción a la Programación",
          description: "Conceptos fundamentales de programación y lógica computacional.",
          duration: "90 min",
          lessons: 5
        },
        {
          title: "Análisis de Datos Básico",
          description: "Herramientas y técnicas para analizar datos y extraer insights valiosos.",
          duration: "75 min",
          lessons: 4
        },
        {
          title: "Marketing Digital",
          description: "Estrategias digitales para promocionar productos y servicios en línea.",
          duration: "60 min",
          lessons: 3
        }
      ],
      courses: [
        {
          title: "Fundamentos de Programación",
          weeks: 6,
          lessons: 18
        },
        {
          title: "Análisis de Datos para Negocios",
          weeks: 5,
          lessons: 15
        },
        {
          title: "Marketing Digital y Growth",
          weeks: 5,
          lessons: 14
        }
      ]
    },
    {
      id: "leadership",
      title: "Programa de Preparación Profesional",
      description: "Preparación integral para ingresar o avanzar en el mundo profesional.",
      duration: "8 semanas",
      icon: School,
      isPremium: true,
      moduleCount: 7,
      level: "Todos los niveles",
      rating: 4.9,
      students: "760",
      instructor: "Paula Gómez",
      certificate: "Certificado de preparación profesional",
      features: [
        "Creación de CV y portafolio",
        "Networking profesional",
        "Planificación de carrera y establecimiento de objetivos",
        "Cultura laboral y etiqueta profesional"
      ],
      skills: ["Networking", "Marca personal", "Planificación"],
      modules: [
        {
          title: "Construcción de CV Profesional",
          description: "Aprende a crear un CV que destaque y capture la atención de los reclutadores.",
          duration: "40 min",
          lessons: 2
        },
        {
          title: "Estrategias de Networking",
          description: "Técnicas para construir y mantener una red profesional efectiva.",
          duration: "55 min",
          lessons: 3
        },
        {
          title: "Planificación de Carrera",
          description: "Herramientas para definir objetivos profesionales y crear un plan de carrera.",
          duration: "50 min",
          lessons: 2
        }
      ],
      courses: [
        {
          title: "Marca Personal y CV",
          weeks: 2,
          lessons: 6
        },
        {
          title: "Networking y entrevistas",
          weeks: 3,
          lessons: 8
        },
        {
          title: "Estrategia de carrera",
          weeks: 3,
          lessons: 7
        }
      ]
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Academia Profesional"
        subtitle="Programas intensivos para desarrollar habilidades y mejorar el dominio del inglés, aumentando significativamente tu empleabilidad en el mercado laboral global."
        ctaLink="/diagnostic"
        ctaText="Descubrir mi clase"
        bgClass="bg-gradient-to-r from-green-50 to-blue-50"
        customCTAs={
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 w-full max-w-xl mx-auto">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto px-10 py-7 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105 bg-primary text-primary-foreground hover:bg-primary/90"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
            >
              <Link to="/diagnostic">Descubrir mi clase</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-10 py-7 text-lg bg-transparent border-2 border-primary text-primary hover:bg-primary/[0.08] hover:border-primary transition-all duration-300 hover:scale-105"
              style={{ fontFamily: "Syne, sans-serif", fontWeight: 600 }}
            >
              <Link to={academyTarget}>Ir a la Academia</Link>
            </Button>
          </div>
        }
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Transforma tus Perspectivas Profesionales</h2>
              <p className="text-gray-700 mb-6">
                Nuestra Academia Profesional ofrece programas de formación intensiva diseñados para desarrollar habilidades cruciales que los empleadores están buscando, con especial énfasis en el dominio del idioma inglés y la comunicación profesional.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-gray-700">Instructores expertos con experiencia en la industria</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-gray-700">Clases pequeñas para atención personalizada</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-gray-700">Aprendizaje práctico y aplicado con aplicaciones en el mundo real</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-gray-700">Asistencia para la colocación laboral al finalizar</p>
                </div>
              </div>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Formación académica" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestros Programas Académicos</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Programas completos diseñados para desarrollar las habilidades que necesitas para el éxito profesional.
            </p>
          </div>
          
          <Tabs defaultValue="program1" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="program1">Inglés Profesional</TabsTrigger>
              <TabsTrigger value="program2">Habilidades Técnicas</TabsTrigger>
              <TabsTrigger value="program3">Preparación Profesional</TabsTrigger>
            </TabsList>
            
            {programs.map((program, index) => (
              <TabsContent key={index} value={`program${index + 1}`} className="animate-fade-in">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                        <program.icon size={24} className="text-primary" />
                      </div>
                      {program.isPremium && (
                        <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
                          Premium
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-2xl">{program.title}</CardTitle>
                    <CardDescription className="mb-4">{program.description}</CardDescription>
                    <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Play size={16} />
                        <span>{program.moduleCount} etapas guiadas</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GraduationCap size={16} />
                        <span>{program.level}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star size={16} />
                        <span>{program.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{program.students} estudiantes</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Award size={16} />
                        <span>{program.certificate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <School size={16} />
                        <span>Instructor: {program.instructor}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Características del Programa:</h4>
                      <ul className="space-y-2 mb-6">
                        {program.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Habilidades que desarrollarás:</h4>
                      <div className="flex flex-wrap gap-2">
                        {program.skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-slate-100 text-slate-700 text-sm px-3 py-1 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Layers className="h-4 w-4 text-primary" />
                        Rutas del programa por etapas
                      </h4>
                      <div className="space-y-3">
                        {program.courses.map((course, idx) => (
                          <div key={course.title} className="border rounded-lg p-4 bg-white shadow-soft">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              <div>
                                <p className="text-sm text-slate-500">Curso {idx + 1}</p>
                                <h5 className="font-semibold text-lg">{course.title}</h5>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{course.weeks} semanas</span>
                                <span>{course.lessons} lecciones</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Módulos del Programa:</h4>
                      <div className="space-y-3">
                        {program.modules.map((module, idx) => (
                          <div key={idx} className="border rounded-lg p-4 bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                              <h5 className="font-medium text-lg">{module.title}</h5>
                              <div className="text-sm text-gray-500 flex items-center gap-2">
                                <Clock size={14} />
                                <span>{module.duration}</span>
                                <span>•</span>
                                <span>{module.lessons} lecciones</span>
                              </div>
                            </div>
                            <p className="text-gray-600 text-sm">{module.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button asChild className="w-full">
                      <Link to={`/training-materials?branch=${program.id}`}>
                        <Play className="mr-2 h-4 w-4" />
                        Ver Contenido
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80" 
                alt="Ruta de estudio" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Nuestro Enfoque de Aprendizaje</h2>
              <p className="text-gray-700 mb-6">
                Creemos en el aprendizaje práctico y orientado a resultados que te prepara para el éxito en el mundo real. Nuestra metodología combina:
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <BookOpen className="mr-2 h-5 w-5 text-primary" />
                    Aprendizaje Estructurado
                  </h3>
                  <p className="text-gray-700">
                    Plan de estudios cuidadosamente diseñado que desarrolla habilidades progresivamente, con objetivos y resultados de aprendizaje claros.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <GraduationCap className="mr-2 h-5 w-5 text-primary" />
                    Aplicación Práctica
                  </h3>
                  <p className="text-gray-700">
                    Proyectos y ejercicios prácticos que aplican conceptos a escenarios y desafíos del mundo real.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <Users className="mr-2 h-5 w-5 text-primary" />
                    Aprendizaje Colaborativo
                  </h3>
                  <p className="text-gray-700">
                    Trabajo en grupo y aprendizaje entre pares que desarrolla habilidades de trabajo en equipo y construye redes profesionales.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <School className="mr-2 h-5 w-5 text-primary" />
                    Retroalimentación Personalizada
                  </h3>
                  <p className="text-gray-700">
                    Evaluaciones regulares y retroalimentación personalizada para seguir el progreso y enfocarse en áreas de mejora.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">¿Listo para Elevar tus Habilidades?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Explora nuestro catálogo completo de estudios y comienza tu viaje de aprendizaje.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 max-w-xl mx-auto">
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>
              <Link to="/diagnostic">Descubrir mi clase</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white/10 hover:text-white" style={{ fontFamily: "Syne, sans-serif", fontWeight: 600 }}>
              <Link to={academyTarget}>Ir a la Academia</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AcademyPage;
