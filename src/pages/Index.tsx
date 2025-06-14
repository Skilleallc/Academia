
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ServiceSection from "@/components/ServiceSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Cog } from "lucide-react";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  const { isAdmin } = useAuth();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Admin Quick Access Button - Only visible for admins */}
      {isAdmin() && (
        <div className="container mx-auto px-4 py-4">
          <Button asChild variant="outline" className="flex items-center gap-2">
            <Link to="/admin">
              <Cog className="h-5 w-5" />
              <span>Acceder al Panel de Administración</span>
            </Link>
          </Button>
        </div>
      )}
      
      <Hero
        title="Impulsa Tu Carrera a Nuevas Alturas"
        subtitle="Ya sea que estés buscando un nuevo puesto, preparándote para entrevistas o desarrollando nuevas habilidades, tenemos los recursos para ayudarte a tener éxito."
        ctaLink="/contact"
        ctaText="Comenzar"
        secondaryCTALink="/about"
        secondaryCTAText="Conocer Más"
      />
      
      <ServiceSection />
      
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Equipo trabajando juntos" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Por qué elegir CareerLaunchpad?</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700"><span className="font-semibold">Servicios Integrales:</span> Ofrecemos soluciones completas de desarrollo profesional, desde el reclutamiento hasta la formación.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700"><span className="font-semibold">Experiencia en la Industria:</span> Nuestro equipo está formado por profesionales en reclutamiento y desarrollo de carrera con años de experiencia.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700"><span className="font-semibold">Resultados Probados:</span> Nuestros clientes y candidatos han logrado consistentemente el éxito profesional a través de nuestros programas.</p>
                </div>
              </div>
              <Button asChild size="lg">
                <Link to="/about">Sobre Nuestro Enfoque</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Testimonials />
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">¿Listo para Llevar Tu Carrera al Siguiente Nivel?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Únete a miles de profesionales que han transformado sus carreras con CareerLaunchpad.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Comienza Hoy</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
      
      {/* ChatBot Component */}
      <ChatBot />
    </div>
  );
};

export default Index;
