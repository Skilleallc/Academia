
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";
import { Helmet } from "react-helmet-async";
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
      <SEO
        title="Skillea | Coaching y formación para tu carrera"
        description="Impulsa tu carrera con coaching, formación práctica y un mapa de habilidades gamificado. Diseñado para profesionales en crecimiento."
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Skillea",
          description: "Plataforma de desarrollo profesional con coaching, formación y mapa de habilidades gamificado.",
          provider: { "@type": "Organization", name: "Skillea" }
        })}</script>
      </Helmet>
      <Navbar />
      <main>
      {/* Admin Quick Access Button - Only visible for admins */}
      {isAdmin() && (
        <div className="container mx-auto px-4 py-4">
          <Button asChild variant="outline" className="flex items-center gap-2 shadow-soft hover:shadow-medium transition-all duration-300">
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
        secondaryCTALink="/coaching"
        secondaryCTAText="Conoce el Coaching"
      />
      
      <ServiceSection />
      
      <section className="py-24 gradient-bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Equipo trabajando juntos" 
                className="rounded-2xl shadow-strong w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">¿Por qué elegir Skillea?</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-primary to-primary/80 rounded-full p-2 mt-1 shadow-soft">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Servicios Integrales</h3>
                    <p className="text-slate-600 leading-relaxed">Ofrecemos soluciones completas de desarrollo profesional, desde el coaching hasta la formación.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-primary to-primary/80 rounded-full p-2 mt-1 shadow-soft">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Experiencia en la Industria</h3>
                    <p className="text-slate-600 leading-relaxed">Nuestro equipo está formado por profesionales en coaching y desarrollo de carrera con años de experiencia.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-primary to-primary/80 rounded-full p-2 mt-1 shadow-soft">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">Resultados Probados</h3>
                    <p className="text-slate-600 leading-relaxed">Nuestros clientes y candidatos han logrado consistentemente el éxito profesional a través de nuestros programas.</p>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-white shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105">
                <Link to="/coaching">Explorar Coaching</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Testimonials />
      
      <section className="py-20 bg-gradient-to-r from-primary via-primary/95 to-secondary shadow-strong">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">¿Listo para Llevar Tu Carrera al Siguiente Nivel?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Únete a miles de profesionales que han transformado sus carreras con Skillea.
          </p>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-50 shadow-strong hover:shadow-medium transition-all duration-300 hover:scale-105 px-10 py-7 text-lg font-semibold">
            <Link to="/contact">Comienza Hoy</Link>
          </Button>
        </div>
      </section>
      </main>
      
      <Footer />
      
      {/* ChatBot Component */}
      <ChatBot />
    </div>
  );
};

export default Index;
