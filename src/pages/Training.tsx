import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SEO from "@/components/SEO";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Book, Pencil, Users, GraduationCap } from "lucide-react";

const TrainingPage = () => {
  const courses = [
    {
      title: "Dominio de Entrevistas",
      description: "Aprende técnicas para destacar en entrevistas de trabajo, incluyendo estrategias de preparación, manejo de preguntas y seguimiento.",
      duration: "4 semanas",
      icon: Users,
      level: "Todos los niveles",
    },
    {
      title: "Taller de Creación de CV",
      description: "Crea un CV destacado que resalte tus habilidades y experiencias de la manera más efectiva.",
      duration: "2 semanas",
      icon: Pencil,
      level: "Principiante a Intermedio",
    },
    {
      title: "Habilidades de Negociación Salarial",
      description: "Desarrolla la confianza y las técnicas para negociar tu paquete de compensación de manera efectiva.",
      duration: "3 semanas",
      icon: Book,
      level: "Intermedio a Avanzado",
    },
    {
      title: "Academia",
      description: "Accede a nuestra biblioteca de videos formativos para mejorar tus habilidades y prepararte para entrevistas de trabajo.",
      duration: "Acceso ilimitado",
      icon: GraduationCap,
      level: "Todos los niveles",
      link: "/training-materials"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Formación para entrevistas y carrera | Skillea"
        description="Cursos de formación: dominio de entrevistas, creación de CV, negociación salarial y academia de videos formativos."
        path="/training"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Programas de formación Skillea",
          description: "Cursos prácticos para preparar entrevistas y desarrollar habilidades profesionales.",
          provider: { "@type": "Organization", name: "Skillea" }
        })}</script>
      </Helmet>
      <Navbar />
      <main>
      
      <Hero
        title="Programas de Formación para Entrevistas"
        subtitle="Entrenamiento completo para ayudarte a prepararte y destacar en entrevistas de trabajo, aumentando tus posibilidades de conseguir tu trabajo ideal."
        ctaLink="/contact"
        ctaText="Inscríbete Ahora"
        bgClass="bg-gradient-to-r from-blue-50 to-green-50"
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Por Qué Importa la Formación para Entrevistas</h2>
              <p className="text-gray-700 mb-6">
                Incluso los candidatos más cualificados pueden tener dificultades para asegurar empleos si no se desempeñan bien en las entrevistas. Nuestros programas de formación te equipan con las habilidades y la confianza para mostrar tus capacidades de manera efectiva.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Aprende a comunicar tu valor de manera efectiva</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Practica a través de entrevistas simuladas con expertos de la industria</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Recibe retroalimentación personalizada y estrategias de mejora</p>
                </div>
              </div>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Formación para entrevistas" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestros Cursos de Formación</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Cursos completos diseñados para prepararte para cada aspecto del proceso de entrevista laboral.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, index) => (
              <Card key={index} className="transition-all duration-300 hover:shadow-lg animate-fade-up h-full" style={{ animationDelay: `${index * 150}ms` }}>
                <CardHeader>
                  <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                    <course.icon size={24} className="text-primary" />
                  </div>
                  <CardTitle>{course.title}</CardTitle>
                  <CardDescription>
                    Duración: {course.duration} | Nivel: {course.level}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-6">{course.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to={course.link || "/contact"}>
                      {course.title === "Academia" ? "Ver Material" : "Más Información"}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
              <img 
                src="https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Metodología de formación" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Nuestra Metodología de Formación</h2>
              <p className="text-gray-700 mb-6">
                Combinamos conocimiento teórico con experiencia práctica para asegurar que estés completamente preparado para entrevistas reales.
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl mb-2">Aprender</h3>
                  <p className="text-gray-700">
                    Estudia técnicas de entrevista, preguntas comunes y preparación específica para la industria a través de nuestros materiales completos.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Practicar</h3>
                  <p className="text-gray-700">
                    Participa en entrevistas simuladas con profesionales de la industria que proporcionan experiencias de entrevista realistas.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Revisar</h3>
                  <p className="text-gray-700">
                    Recibe retroalimentación detallada y planes de mejora personalizados para mejorar tu desempeño.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Dominar</h3>
                  <p className="text-gray-700">
                    Aplica lo que has aprendido a través de la práctica continua hasta que la excelencia en entrevistas se convierta en algo natural.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">¿Listo para Destacar en Tu Próxima Entrevista?</h2>
          <p className="text-lg text-foreground/90 max-w-3xl mx-auto mb-10">
            Explora nuestro catálogo de estudios especializados o inscríbete en nuestros programas de formación.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Inscríbete Hoy</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-foreground border-white hover:bg-muted">
              <Link to="/study-catalog">Ver Catálogo de Estudios</Link>
            </Button>
          </div>
        </div>
      </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default TrainingPage;
