import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  ClipboardList,
  Route as RouteIcon,
  Users,
  GraduationCap,
  Target,
  MessageSquare,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
  {
    icon: Compass,
    title: "Diagnóstico de punto de partida",
    desc: "Ubicamos tu momento actual: exploración, preparación, ejecución o posicionamiento.",
  },
  {
    icon: ClipboardList,
    title: "Evaluación profesional",
    desc: "Analizamos experiencia, skills, fortalezas, objetivos y nivel real de preparación.",
  },
  {
    icon: RouteIcon,
    title: "Ruta personalizada",
    desc: "Diseñamos un plan de trabajo según tu perfil y el tipo de oportunidad que buscas.",
  },
  {
    icon: Users,
    title: "Acompañamiento aplicado",
    desc: "Sesiones 1:1, contenido práctico y seguimiento continuo.",
  },
];

const learnings = [
  "Entender el mercado actual y cómo se contrata hoy",
  "Construir un perfil competitivo y diferenciado",
  "Traducir tu experiencia en valor concreto",
  "Prepararte para entrevistas reales de selección",
  "Identificar y comunicar tus habilidades transferibles",
];

const afterCourse = [
  {
    icon: Target,
    title: "Exposición profesional",
    items: [
      "Optimización de perfil profesional",
      "Estrategia de aplicación a oportunidades",
      "Preparación final antes de postular",
      "Aval Skillea",
      "Dashboard de habilidades",
    ],
  },
  {
    icon: BarChart3,
    title: "Evaluación y validación",
    items: [
      "Entrevistas simuladas",
      "Análisis de desempeño",
      "Feedback claro y accionable",
    ],
  },
];

type Tab = "coaching" | "academia";

const Servicios = () => {
  useScrollReveal();
  const [tab, setTab] = useState<Tab>("coaching");

  const tabBtn = (id: Tab, label: string, sub: string) => {
    const active = tab === id;
    return (
      <button
        key={id}
        onClick={() => setTab(id)}
        className="flex-1 text-left rounded-xl px-5 py-4 transition-all duration-300"
        style={{
          background: active ? "var(--bg-primary)" : "transparent",
          border: `1px solid ${active ? "var(--amber-border)" : "var(--border-light)"}`,
          boxShadow: active ? "var(--shadow-md)" : "none",
        }}
        aria-pressed={active}
      >
        <div
          className="text-sm font-bold"
          style={{ color: active ? "var(--blue-primary)" : "var(--text-secondary)" }}
        >
          {label}
        </div>
        <div className="text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>
          {sub}
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-secondary)" }}>
      <SEO
        title="Servicios | Formación personalizada y Academia Online — Skillea"
        description="Coaching 1:1 para diseñar tu estrategia de carrera y una academia online estructurada para construir posicionamiento profesional a tu ritmo."
        path="/servicios"
      />
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="gradient-bg-hero py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-5">Nuestros servicios</h1>
            <p className="text-lg max-w-2xl mx-auto">
              Dos formas de avanzar: acompañamiento uno a uno o formación estructurada
              en la academia. Ambas construyen la misma base — claridad, posicionamiento
              y ejecución.
            </p>
          </div>
        </section>

        {/* Tabs */}
        <section className="px-6 -mt-8">
          <div
            className="max-w-3xl mx-auto rounded-2xl p-2 flex flex-col sm:flex-row gap-2"
            style={{
              background: "var(--bg-tertiary)",
              border: "1px solid var(--border-light)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {tabBtn("coaching", "Formación Personalizada", "Coaching 1:1")}
            {tabBtn("academia", "Academia Online", "EdTech · a tu ritmo")}
          </div>
        </section>

        {/* Coaching */}
        {tab === "coaching" && (
          <section className="py-16 px-6 animate-fade-in">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                Acompañamiento 1:1 para diseñar y ejecutar tu estrategia de carrera
              </h2>
              <p className="text-lg mb-12 max-w-3xl" style={{ color: "var(--text-secondary)" }}>
                Un proceso guiado para entender tu punto de partida, evaluar tu perfil y
                construir una ruta de avance con foco, diferenciación y sentido.
              </p>

              <div className="grid md:grid-cols-2 gap-5">
                {steps.map((s, i) => (
                  <div key={s.title} className="card-elevated p-6 scroll-reveal">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-bold"
                        style={{ background: "var(--navy-soft)", color: "var(--blue-primary)" }}
                      >
                        {i + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <s.icon className="w-4 h-4" style={{ color: "var(--amber-primary)" }} />
                          <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                            {s.title}
                          </h3>
                        </div>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="mt-10 rounded-2xl p-7"
                style={{ background: "var(--amber-soft)", border: "1px solid var(--amber-border)" }}
              >
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--amber-hover)" }}>
                  Resultado
                </div>
                <p className="text-lg" style={{ color: "var(--text-primary)" }}>
                  Sales con mayor claridad sobre tu dirección, mejor lectura de tu valor
                  profesional y una estrategia concreta para avanzar.
                </p>
              </div>

              <div className="mt-10 text-center">
                <Button asChild size="lg" className="btn-golden border-0 px-8 py-6 text-base font-semibold">
                  <Link to="/asesoria">
                    Diseña tu ruta profesional
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Academia */}
        {tab === "academia" && (
          <section className="py-16 px-6 animate-fade-in">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                Formación estructurada para construir carrera a tu ritmo
              </h2>
              <p className="text-lg mb-12 max-w-3xl" style={{ color: "var(--text-secondary)" }}>
                Desarrolla la base que el mercado exige: claridad profesional,
                posicionamiento, preparación para selección y criterio estratégico.
              </p>

              <div className="card-elevated p-7 mb-10">
                <div className="flex items-center gap-2 mb-5">
                  <GraduationCap className="w-5 h-5" style={{ color: "var(--blue-primary)" }} />
                  <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                    Lo que aprenderás
                  </h3>
                </div>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {learnings.map((l) => (
                    <li key={l} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "var(--emerald-primary)" }} />
                      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="text-xl font-bold mb-5" style={{ color: "var(--text-primary)" }}>
                Qué sucede después de completar el curso
              </h3>
              <div className="grid md:grid-cols-2 gap-5">
                {afterCourse.map((b) => (
                  <div key={b.title} className="card-elevated p-6 scroll-reveal">
                    <div className="flex items-center gap-2 mb-4">
                      <b.icon className="w-5 h-5" style={{ color: "var(--amber-primary)" }} />
                      <h4 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                        {b.title}
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {b.items.map((i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--blue-mid)" }} />
                          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{i}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <Button asChild size="lg" className="btn-golden border-0 px-8 py-6 text-base font-semibold">
                  <Link to="/study-catalog">
                    Accede a la academia
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <p className="text-sm mt-3" style={{ color: "var(--text-tertiary)" }}>
                  Conecta con tu Mastery Map — el árbol de progreso.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Contacto */}
        <section className="pb-20 px-6">
          <div
            className="max-w-3xl mx-auto rounded-2xl p-8 text-center"
            style={{ background: "var(--bg-primary)", border: "1px solid var(--border-light)" }}
          >
            <MessageSquare className="w-6 h-6 mx-auto mb-3" style={{ color: "var(--blue-primary)" }} />
            <p className="mb-5" style={{ color: "var(--text-secondary)" }}>
              ¿No sabes cuál de los dos caminos te conviene? Conversemos.
            </p>
            <Button asChild variant="outline">
              <Link to="/contact">Hablar con el equipo</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Servicios;
