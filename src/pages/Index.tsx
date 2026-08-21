import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  Cog,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Briefcase,
  Compass,
  TrendingUp,
  Users,
  GraduationCap,
  Map,
  Target,
  Building2,
} from "lucide-react";
import ChatBot from "@/components/ChatBot";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const audiences = [
  {
    icon: Compass,
    title: "Estás explorando",
    desc: "No tienes claro tu siguiente paso profesional y quieres decidir con criterio, no por descarte.",
  },
  {
    icon: TrendingUp,
    title: "Quieres avanzar",
    desc: "Tienes experiencia, pero tu perfil no refleja tu valor real ni te abre las puertas correctas.",
  },
  {
    icon: Target,
    title: "Estás en búsqueda activa",
    desc: "Aplicas a oportunidades sin respuesta y necesitas preparación real para procesos de selección.",
  },
  {
    icon: Building2,
    title: "Eres empresa",
    desc: "Buscas talento LATAM validado técnica y culturalmente, sin procesos eternos.",
  },
];

const pillars = [
  {
    icon: Users,
    title: "Formación personalizada",
    desc: "Acompañamiento 1:1 para diagnosticar tu punto de partida y construir una ruta con foco.",
    to: "/servicios",
  },
  {
    icon: GraduationCap,
    title: "Academia online",
    desc: "Contenido estructurado y aplicado para construir posicionamiento profesional a tu ritmo.",
    to: "/academy",
  },
  {
    icon: Map,
    title: "Mastery Map",
    desc: "Un mapa de habilidades gamificado que hace visible tu progreso y tus próximos pasos.",
    to: "/study-catalog",
  },
  {
    icon: Briefcase,
    title: "Staffing",
    desc: "Conexión con empresas que buscan talento LATAM evaluado y listo para integrarse.",
    to: "/staffing",
  },
];

const outcomes = [
  "Claridad sobre tu dirección profesional y tu siguiente paso",
  "Un perfil que comunica valor concreto, no funciones",
  "Preparación real para entrevistas y procesos de selección",
  "Criterio para leer el mercado y elegir oportunidades",
  "Progreso medible y visible en tu mapa de habilidades",
  "Acceso a oportunidades a través de nuestra red",
];

const reasons = [
  {
    title: "Metodología, no motivación",
    desc: "Combinamos psicología organizacional, datos y experiencia real en adquisición de talento.",
  },
  {
    title: "Enfoque LATAM",
    desc: "Entendemos el contexto regional y lo que el mercado global espera de un profesional latinoamericano.",
  },
  {
    title: "Progreso visible",
    desc: "Cada avance queda registrado: habilidades, atributos y evidencia de tu evolución.",
  },
  {
    title: "Del aprendizaje a la oportunidad",
    desc: "No terminamos en el contenido: conectamos formación con procesos reales de contratación.",
  },
];

const Index = () => {
  const { isAdmin } = useAuth();
  useScrollReveal();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      <SEO
        title="Skillea | Desarrollo profesional para LATAM"
        description="Formación personalizada, academia online y staffing para profesionales latinoamericanos que quieren competir y destacar en el mercado global."
        path="/"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Skillea",
          description:
            "Plataforma de desarrollo profesional gamificada para LATAM, con rutas estructuradas, proyectos prácticos y seguimiento de progreso.",
          provider: { "@type": "Organization", name: "Skillea" },
        })}</script>
      </Helmet>
      <Navbar />
      <main className="flex-1">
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

        {/* 1. HERO */}
        <section
          className="relative overflow-hidden min-h-[80vh] flex items-center py-20"
          style={{ background: "linear-gradient(180deg, #FFFFFF 0%, var(--bg-secondary) 100%)" }}
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl -z-10" style={{ background: "rgba(27,42,107,0.06)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl -z-10" style={{ background: "rgba(245,166,35,0.08)" }} />

          <div className="max-w-5xl mx-auto text-center px-6">
            <div className="inline-block mb-6">
              <div
                className="flex items-center gap-2 rounded-full px-4 py-2"
                style={{ background: "var(--blue-soft)", border: "1px solid var(--blue-border)" }}
              >
                <Sparkles className="w-4 h-4" style={{ color: "var(--blue-primary)" }} />
                <span className="text-sm font-semibold" style={{ color: "var(--blue-primary)" }}>
                  Desarrollo profesional con método
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: "var(--text-primary)" }}>
              Construye la carrera que el{" "}
              <span style={{ color: "var(--blue-primary)" }}>mercado global</span>{" "}
              reconoce
            </h1>

            <p className="text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Skillea acompaña a profesionales latinoamericanos a ganar claridad,
              posicionamiento y acceso real a oportunidades — con formación aplicada
              y progreso medible.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="btn-golden border-0 px-8 font-semibold">
                <Link to="/servicios">
                  Ver nuestros servicios
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                  color: "var(--text-primary)",
                }}
              >
                <Link to="/academy">Explorar la Academia</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 2. ¿PARA QUIÉN ES SKILLEA? */}
        <section className="py-20 px-6" style={{ background: "var(--bg-primary)" }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                ¿Para quién es Skillea?
              </h2>
              <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                Cada momento profesional necesita un enfoque distinto. Estos son los
                nuestros.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {audiences.map((a) => (
                <div key={a.title} className="card-elevated p-6 scroll-reveal">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "var(--navy-soft)" }}
                  >
                    <a.icon className="w-5 h-5" style={{ color: "var(--blue-primary)" }} />
                  </div>
                  <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {a.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ¿QUÉ ES SKILLEA? */}
        <section
          className="py-20 px-6"
          style={{
            background: "var(--bg-secondary)",
            borderTop: "1px solid var(--border-light)",
            borderBottom: "1px solid var(--border-light)",
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                ¿Qué es Skillea?
              </h2>
              <p className="text-lg max-w-3xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                Un ecosistema de desarrollo profesional que une acompañamiento humano,
                formación estructurada y conexión con empresas.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {pillars.map((p) => (
                <Link key={p.title} to={p.to} className="card-elevated p-6 block scroll-reveal">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "var(--amber-soft)" }}
                  >
                    <p.icon className="w-5 h-5" style={{ color: "var(--amber-hover)" }} />
                  </div>
                  <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
                    {p.desc}
                  </p>
                  <span className="text-sm font-medium inline-flex items-center gap-1" style={{ color: "var(--blue-mid)" }}>
                    Ver más <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ¿QUÉ LOGRARÁS? */}
        <section className="py-20 px-6" style={{ background: "var(--bg-primary)" }}>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                ¿Qué lograrás?
              </h2>
              <p className="text-lg mb-6" style={{ color: "var(--text-secondary)" }}>
                Resultados concretos, no promesas genéricas. Esto es lo que cambia
                cuando trabajas con método.
              </p>
              <Button asChild className="btn-golden border-0 font-semibold">
                <Link to="/servicios">
                  Empieza tu ruta
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>

            <ul className="space-y-3">
              {outcomes.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-3 rounded-xl p-4"
                  style={{ background: "var(--bg-secondary)", border: "1px solid var(--border-light)" }}
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--emerald-primary)" }} />
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. POR QUÉ SKILLEA */}
        <section
          className="py-20 px-6"
          style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-light)" }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Por qué Skillea
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {reasons.map((r) => (
                <div key={r.title} className="card-elevated p-6 scroll-reveal">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {r.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA FINAL */}
        <section className="gradient-bg-hero py-20 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Da el siguiente paso con dirección</h2>
            <p className="text-lg mb-8">
              Conversemos sobre tu momento profesional y qué camino tiene más sentido
              para ti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-golden border-0 px-8 font-semibold">
                <Link to="/contact">Contáctanos</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "#FFFFFF",
                }}
              >
                <Link to="/sobre-nosotros">Conoce al equipo</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
};

export default Index;
