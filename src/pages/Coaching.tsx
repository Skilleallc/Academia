import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import SEO from "@/components/SEO";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, TrendingUp, Users } from "lucide-react";

const CoachingPage = () => {
  const focusAreas = [
    {
      title: "Objetivos Claros",
      description: "Definimos metas profesionales alcanzables con un plan paso a paso.",
      icon: Target,
    },
    {
      title: "Estrategia de Crecimiento",
      description: "Fortalecemos tu perfil con habilidades clave y una propuesta de valor diferenciada.",
      icon: TrendingUp,
    },
    {
      title: "Acompañamiento Humano",
      description: "Sesiones personalizadas para mantener tu motivación y medir avances reales.",
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Coaching profesional 1:1 | Skillea"
        description="Coaching personalizado para definir objetivos, acelerar tu crecimiento y diferenciar tu perfil profesional."
        path="/coaching"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Coaching profesional Skillea",
          description: "Sesiones de coaching personalizado para crecimiento profesional.",
          provider: { "@type": "Organization", name: "Skillea" }
        })}</script>
      </Helmet>
      <Navbar />
      <main>
      <Hero
        title="Coaching Profesional"
        subtitle="Acompañamiento personalizado para tomar decisiones estratégicas y acelerar tu crecimiento profesional."
        ctaLink="/contact"
        ctaText="Agendar una sesión"
        bgClass="bg-gradient-to-r from-purple-50 to-sky-50"
      />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Impulsa tu carrera con claridad</h2>
              <p className="text-gray-700 mb-6">
                En Skillea te ayudamos a identificar tus fortalezas, definir un rumbo profesional y diseñar un plan de acción realista para avanzar con confianza.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-gray-700">Diagnóstico personalizado de tu situación actual.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-gray-700">Hoja de ruta con objetivos a corto, mediano y largo plazo.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-gray-700">Feedback continuo para mantener el enfoque y la motivación.</p>
                </div>
              </div>
            </div>
            <div className="order-first lg:order-last">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                alt="Sesión de coaching profesional"
                className="rounded-2xl shadow-strong w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Áreas de enfoque</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Nuestro coaching combina estrategia, habilidades y acompañamiento para que avances de forma consistente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {focusAreas.map((area) => (
              <Card key={area.title} className="shadow-soft h-full">
                <CardHeader>
                  <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                    <area.icon size={24} className="text-primary" />
                  </div>
                  <CardTitle>{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{area.description}</p>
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
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                alt="Planificación de carrera"
                className="rounded-2xl shadow-strong w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Así trabajamos contigo</h2>
              <p className="text-gray-700 mb-6">
                Combinamos sesiones individuales con recursos prácticos para que puedas implementar cambios desde el primer día.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-2 mt-1">
                    <Target className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Evaluación inicial</h3>
                    <p className="text-gray-700">
                      Analizamos tu perfil, objetivos y desafíos actuales para definir un plan personalizado.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-2 mt-1">
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Plan de acción</h3>
                    <p className="text-gray-700">
                      Construimos estrategias claras para mejorar tu perfil, habilidades y posicionamiento.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-2 mt-1">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Seguimiento continuo</h3>
                    <p className="text-gray-700">
                      Revisamos avances, ajustamos objetivos y reforzamos tu progreso.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Empieza hoy tu proceso de coaching
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Agenda una sesión exploratoria y descubre cómo llevar tu carrera al siguiente nivel.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Agendar sesión</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white/10">
              <Link to="/training">Ver formación</Link>
            </Button>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
};

export default CoachingPage;
