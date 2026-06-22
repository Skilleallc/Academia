import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Lock,
  Target,
  Map,
  MessageSquare,
  Zap,
  Users,
  TrendingUp,
  Globe,
  CheckCircle2,
} from "lucide-react";

type Audience = "individual" | "empresas";

const AsesoriaPage = () => {
  const [activeTab, setActiveTab] = useState<Audience>("individual");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Asesoría Profesional | Skillea"
        description="Acompañamiento estratégico para profesionales y empresas que desarrollan talento orientado al mercado global."
        path="/asesoria"
      />
      <Navbar />
      <main className="flex-grow text-foreground">
        {/* Hero */}
        <section className="relative overflow-hidden py-24">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Asesoría Profesional
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Acompañamiento estratégico para profesionales y organizaciones que buscan
              desarrollar talento orientado al mercado global.
            </p>

            <div className="inline-flex bg-surface-alt border border-border rounded-xl p-1 gap-1">
              <button
                onClick={() => setActiveTab("individual")}
                className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === "individual"
                    ? "bg-white text-slate-900 shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Para Profesionales
              </button>
              <button
                onClick={() => setActiveTab("empresas")}
                className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === "empresas"
                    ? "bg-white text-slate-900 shadow"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Para Empresas
              </button>
            </div>
          </div>
        </section>

        {activeTab === "individual" && (
          <section className="py-20 border-t border-border">
            <div className="max-w-4xl mx-auto px-6">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-8 text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-amber-500/20 rounded-full px-3 py-1 mb-4">
                  <Lock className="w-4 h-4 text-amber-400" />
                  <span className="text-xs text-amber-300 font-semibold uppercase tracking-wide">
                    Beneficio por Progreso
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Asesoría Individual</h2>
                <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  A medida que avanzas en Skillea, se abre la posibilidad de sesiones de
                  asesoría personalizadas con expertos. No es un servicio abierto — es algo
                  que se gana con compromiso y progreso real.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-16">
                {[
                  {
                    icon: Target,
                    color: "text-emerald-400",
                    title: "Dirección Profesional",
                    desc: "Claridad sobre hacia dónde ir, qué skills priorizar y cómo posicionarte en el mercado internacional.",
                  },
                  {
                    icon: Map,
                    color: "text-blue-400",
                    title: "Plan de Carrera",
                    desc: "Hoja de ruta concreta con pasos accionables según tu perfil, experiencia y objetivos.",
                  },
                  {
                    icon: MessageSquare,
                    color: "text-violet-400",
                    title: "Feedback Real",
                    desc: "Revisión honesta de tu perfil, CV, LinkedIn y propuesta de valor con recomendaciones directas.",
                  },
                  {
                    icon: Zap,
                    color: "text-orange-400",
                    title: "Preparación Específica",
                    desc: "Apoyo puntual para procesos de selección, cambios de industria o transiciones a roles internacionales.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-surface-alt border border-border rounded-xl p-6"
                  >
                    <item.icon className={`w-8 h-8 ${item.color} mb-3`} />
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-surface-alt/30 border border-border rounded-xl p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">¿Cómo se Accede?</h3>
                <div className="space-y-4">
                  {[
                    {
                      n: "1",
                      color: "bg-emerald-500/20 text-emerald-400",
                      title: "Avanza en tu path",
                      desc: "Completa módulos y demuestra progreso consistente en la plataforma",
                    },
                    {
                      n: "2",
                      color: "bg-blue-500/20 text-blue-400",
                      title: "Se abre la opción",
                      desc: "Al alcanzar ciertos hitos, recibirás acceso para coordinar una sesión",
                    },
                    {
                      n: "3",
                      color: "bg-amber-500/20 text-amber-400",
                      title: "Conversamos",
                      desc: "Una sesión enfocada en tu situación específica y próximos pasos",
                    },
                  ].map((s) => (
                    <div key={s.n} className="flex items-start gap-4">
                      <div
                        className={`w-8 h-8 ${s.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <span className="text-sm font-bold">{s.n}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground mb-1">{s.title}</div>
                        <div className="text-sm text-muted-foreground">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-foreground"
                  >
                    <Link to="/study-catalog">Ver mi Progreso</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "empresas" && (
          <section className="py-20 border-t border-border">
            <div className="max-w-6xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Desarrollo de Talento para Equipos Globales
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Ayudamos a empresas a identificar, evaluar y desarrollar talento
                  latinoamericano con las competencias necesarias para operar en contextos
                  internacionales.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-20">
                {[
                  {
                    icon: Users,
                    gradient: "from-blue-500/20 to-cyan-500/20",
                    iconColor: "text-blue-400",
                    title: "Evaluación de Equipos",
                    desc: "Diagnóstico de competencias actuales de tu equipo con foco en habilidades para mercados globales.",
                  },
                  {
                    icon: TrendingUp,
                    gradient: "from-emerald-500/20 to-teal-500/20",
                    iconColor: "text-emerald-400",
                    title: "Planes de Desarrollo",
                    desc: "Rutas de aprendizaje personalizadas para cada rol o área dentro de tu organización.",
                  },
                  {
                    icon: Globe,
                    gradient: "from-violet-500/20 to-purple-500/20",
                    iconColor: "text-violet-400",
                    title: "Talento Global-Ready",
                    desc: "Preparamos a tu equipo para comunicarse, ejecutar y posicionarse efectivamente en entornos internacionales.",
                  },
                ].map((item) => (
                  <div key={item.title} className="text-center">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    >
                      <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-surface-alt/30 border border-border rounded-2xl p-8 mb-12">
                <h3 className="text-2xl font-bold text-foreground mb-8">Áreas de Trabajo</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Comunicación Profesional en Inglés",
                      desc: "Desarrollo de habilidades de comunicación escrita y oral para equipos que interactúan con clientes o socios internacionales",
                    },
                    {
                      title: "Marca Profesional del Equipo",
                      desc: "Fortalecimiento del perfil profesional colectivo e individual para atraer oportunidades globales",
                    },
                    {
                      title: "Metodologías de Ejecución",
                      desc: "Implantación de frameworks ágiles y mejores prácticas de gestión de proyectos",
                    },
                    {
                      title: "Pensamiento Estratégico",
                      desc: "Capacitación en análisis de mercado y toma de decisiones basada en datos",
                    },
                  ].map((a) => (
                    <div key={a.title} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-foreground mb-1">{a.title}</div>
                        <div className="text-sm text-muted-foreground">{a.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-border rounded-2xl p-10 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  ¿Tu empresa necesita desarrollar talento?
                </h3>
                <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                  Cada organización tiene necesidades distintas. Conversemos sobre tu equipo,
                  tus objetivos y cómo podemos ayudar.
                </p>
                <Button
                  size="lg"
                  asChild
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-foreground"
                >
                  <Link to="/contact">Explorar opciones juntos</Link>
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Sin compromiso. Primera conversación es exploratoria.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AsesoriaPage;
