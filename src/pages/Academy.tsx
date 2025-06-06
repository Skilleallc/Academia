import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Book, BookOpen, GraduationCap, School, Users } from "lucide-react";

const AcademyPage = () => {
  const programs = [
    {
      title: "Inglés Profesional",
      description: "Entrenamiento intensivo de inglés enfocado en comunicación empresarial y profesional.",
      duration: "12 semanas",
      icon: Book,
      features: [
        "Vocabulario empresarial y terminología",
        "Correos electrónicos y escritura profesional",
        "Presentaciones y hablar en público",
        "Habilidades lingüísticas para entrevistas de trabajo"
      ]
    },
    {
      title: "Desarrollo de Habilidades Técnicas",
      description: "Desarrolla habilidades técnicas demandadas que te hacen más atractivo para los empleadores.",
      duration: "16 semanas",
      icon: GraduationCap,
      features: [
        "Fundamentos de programación",
        "Conceptos básicos de análisis de datos",
        "Habilidades de marketing digital",
        "Metodologías de gestión de proyectos"
      ]
    },
    {
      title: "Programa de Preparación Profesional",
      description: "Preparación integral para ingresar o avanzar en el mundo profesional.",
      duration: "8 semanas",
      icon: School,
      features: [
        "Creación de CV y portafolio",
        "Networking profesional",
        "Planificación de carrera y establecimiento de objetivos",
        "Cultura laboral y etiqueta profesional"
      ]
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Academia Profesional"
        subtitle="Programas intensivos para desarrollar habilidades y mejorar el dominio del inglés, aumentando significativamente tu empleabilidad en el mercado laboral global."
        ctaLink="/contact"
        ctaText="Solicitar Ahora"
        bgClass="bg-gradient-to-r from-green-50 to-blue-50"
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
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Instructores expertos con experiencia en la industria</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Clases pequeñas para atención personalizada</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Aprendizaje práctico y aplicado con aplicaciones en el mundo real</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Asistencia para la colocación laboral al finalizar</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/contact">Más Información Sobre Nuestra Academia</Link>
              </Button>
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
                    <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                      <program.icon size={24} className="text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{program.title}</CardTitle>
                    <CardDescription>Duración: {program.duration}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-6">{program.description}</p>
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Características del Programa:</h4>
                      <ul className="space-y-2">
                        {program.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button asChild>
                      <Link to="/contact">Solicitar este Programa</Link>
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
            Explora nuestro catálogo de estudios o solicita ingreso a nuestra Academia Profesional.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/study-catalog">Ver Catálogo de Estudios</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
              <Link to="/contact">Solicitar Academia</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AcademyPage;
