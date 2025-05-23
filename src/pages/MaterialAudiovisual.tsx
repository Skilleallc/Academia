
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Video, Play, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const MaterialAudiovisualPage = () => {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Material Audiovisual"
        subtitle="Accede a nuestra biblioteca de videos formativos para mejorar tus habilidades y prepararte para entrevistas de trabajo."
        ctaLink={isAuthenticated ? "/training-materials" : "/login"}
        ctaText={isAuthenticated ? "Acceder a los videos" : "Iniciar sesión para acceder"}
        bgClass="bg-gradient-to-r from-indigo-50 to-purple-50"
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Aprende a Tu Propio Ritmo</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Nuestra biblioteca de material audiovisual te ofrece contenido de alta calidad para que puedas aprender a tu ritmo y mejorar tus habilidades profesionales.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                  <Video size={24} className="text-primary" />
                </div>
                <CardTitle>Material Gratuito</CardTitle>
                <CardDescription>
                  Videos introductorios a los que puedes acceder sin costo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">
                  Comienza tu formación con nuestros videos introductorios sobre preparación para entrevistas, creación de CV y más.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/training-materials">
                    Explorar Material Gratuito
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="transition-all duration-300 hover:shadow-lg border-primary/30 bg-primary/5">
              <CardHeader>
                <div className="mb-4 bg-primary/20 rounded-full w-12 h-12 flex items-center justify-center">
                  <Play size={24} className="text-primary" />
                </div>
                <CardTitle>Material Premium</CardTitle>
                <CardDescription>
                  Acceso completo a todo nuestro material formativo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">
                  Desbloquea acceso completo a nuestra biblioteca premium con contenido avanzado, ejercicios prácticos y recursos descargables.
                </p>
                <Button asChild className="w-full">
                  <Link to="/checkout">
                    Obtener Acceso Premium
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                  <ArrowRight size={24} className="text-primary" />
                </div>
                <CardTitle>Formación Personalizada</CardTitle>
                <CardDescription>
                  Entrenamiento individual con expertos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">
                  Complementa tu aprendizaje con sesiones personalizadas con nuestros formadores para resolver dudas específicas.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/contact">
                    Solicitar Información
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Por Qué Nuestros Videos Son Efectivos</h2>
              <p className="text-gray-700 mb-6">
                Nuestro material audiovisual está diseñado por profesionales con años de experiencia en reclutamiento y formación, ofreciendo insights prácticos y consejos aplicables inmediatamente.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Contenido estructurado por niveles de dificultad</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Ejemplos prácticos y casos reales</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Acceso ilimitado para revisar el contenido cuantas veces necesites</p>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Material audiovisual" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">¿Listo para Comenzar a Aprender?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Accede ahora a nuestra biblioteca de videos formativos y mejora tus habilidades profesionales.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to={isAuthenticated ? "/training-materials" : "/login"}>
              {isAuthenticated ? "Ver Videos" : "Iniciar Sesión"}
            </Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default MaterialAudiovisualPage;
