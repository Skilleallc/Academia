
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, Users, Search } from "lucide-react";

const RecruitmentPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Servicios de Reclutamiento"
        subtitle="Conectamos talento de alto nivel con empresas líderes. Nuestros servicios de reclutamiento están diseñados para beneficiar tanto a empleadores como a buscadores de empleo."
        ctaLink="/contact"
        ctaText="Comenzar"
        bgClass="bg-gradient-to-r from-blue-50 to-indigo-50"
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Para Empleadores</h2>
              <p className="text-gray-700 mb-6">
                Encontrar el talento adecuado es crucial para el éxito de su empresa. Nuestros servicios de reclutamiento están diseñados para conectarlo con candidatos calificados que coincidan no solo con sus requisitos de habilidades, sino también con su cultura empresarial.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Acceso a candidatos preseleccionados y calificados</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Reducción del tiempo de contratación y costos de reclutamiento</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Reclutamiento especializado para roles técnicos y profesionales</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/contact">Contratar Talento</Link>
              </Button>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80" 
                alt="Contratación de empleador" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80" 
                alt="Buscador de empleo" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Para Buscadores de Empleo</h2>
              <p className="text-gray-700 mb-6">
                Tu carrera merece las mejores oportunidades. Nuestros servicios de reclutamiento te ayudan a conectarte con empresas que valoran tus habilidades y ofrecen potencial de crecimiento.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Acceso a oportunidades laborales exclusivas no listadas en otros lugares</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Orientación profesional y emparejamiento laboral basado en tus habilidades y objetivos</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Preparación para entrevistas y retroalimentación para ayudarte a tener éxito</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/contact">Encontrar un Trabajo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nuestro Proceso de Reclutamiento</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Seguimos un proceso de reclutamiento estructurado y transparente para garantizar las mejores coincidencias entre candidatos y empresas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="transition-all duration-300 hover:shadow-lg animate-fade-up" style={{ animationDelay: '0ms' }}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <Search size={32} className="text-primary" />
                </div>
                <CardTitle>1. Evaluación</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Evaluamos cuidadosamente tanto las necesidades del empleador como las cualificaciones del candidato para garantizar la coincidencia adecuada.
                </p>
              </CardContent>
            </Card>
            
            <Card className="transition-all duration-300 hover:shadow-lg animate-fade-up" style={{ animationDelay: '150ms' }}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <Users size={32} className="text-primary" />
                </div>
                <CardTitle>2. Conexión</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Facilitamos entrevistas y discusiones entre empleadores y candidatos preseleccionados.
                </p>
              </CardContent>
            </Card>
            
            <Card className="transition-all duration-300 hover:shadow-lg animate-fade-up" style={{ animationDelay: '300ms' }}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <BriefcaseBusiness size={32} className="text-primary" />
                </div>
                <CardTitle>3. Colocación</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  Apoyamos a ambas partes durante el proceso de contratación y proporcionamos seguimiento para garantizar la satisfacción.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">¿Listo para Transformar tu Contratación o Búsqueda de Empleo?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Contáctanos hoy para discutir cómo nuestros servicios de reclutamiento pueden ayudarte.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Contactar a Nuestro Equipo de Reclutamiento</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default RecruitmentPage;
