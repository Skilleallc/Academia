import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Map,
  Layers,
  Trophy,
  BookOpen,
  Zap,
  TrendingUp,
  Users,
  Network,
  Briefcase,
  BarChart,
  FileText,
  ChevronDown,
  Check,
  Lock,
  Globe,
  Target,
  Star,
  Flame,
  ArrowRight,
} from "lucide-react";

const Academy = () => {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-secondary)" }}>
      <Navbar />

      <main className="flex-1">
        {/* SECCIÓN 1: Hero */}
        <section
          style={{ background: "linear-gradient(180deg, #0d1117 0%, #070b14 100%)" }}
          className="pt-28 pb-20 px-6 text-center"
        >
          <div
            className="inline-flex items-center gap-2 mb-6"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "999px",
              padding: "6px 16px",
            }}
          >
            <span className="text-sm font-medium" style={{ color: "var(--text-tertiary)" }}>
              Academia Profesional Skillea
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
            Transforma tu Carrera Profesional
          </h1>

          <p
            className="text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--text-tertiary)" }}
          >
            Plataforma de desarrollo profesional diseñada para latinoamericanos que buscan
            competir en el mercado global. Aprende con un sistema estructurado que se adapta
            a tu ritmo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild style={{ background: "#10b981", color: "white" }}>
              <Link to="/diagnostic">
                Descubrir mi Perfil <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                color: "var(--text-primary)",
                background: "transparent",
              }}
            >
              <Link to="/study-catalog">Explorar Contenido</Link>
            </Button>
          </div>
        </section>

        {/* SECCIÓN 2: Cómo Está Organizado */}
        <section className="py-20 px-6" style={{ background: "var(--bg-primary)" }}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
              Cómo Está Organizado el Contenido
            </h2>
            <p className="mb-14" style={{ color: "var(--text-tertiary)" }}>
              La Academia usa un sistema de rutas y módulos progresivos
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(16,185,129,0.15)" }}
                >
                  <Map className="w-7 h-7" style={{ color: "#10b981" }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                  Rutas (Paths)
                </h3>
                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                  Secuencias de módulos agrupados por área temática. Cada ruta desarrolla
                  una competencia de principio a fin.
                </p>
              </div>

              <div className="text-center p-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(245,166,35,0.15)" }}
                >
                  <Layers className="w-7 h-7" style={{ color: "var(--amber-primary)" }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                  Módulos
                </h3>
                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                  Cada módulo es un ejercicio aplicado con objetivos claros y un entregable
                  concreto que va a tu portfolio.
                </p>
              </div>

              <div className="text-center p-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(126,200,227,0.15)" }}
                >
                  <Trophy className="w-7 h-7" style={{ color: "var(--blue-primary)" }} />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                  Hitos
                </h3>
                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                  Al completar una ruta desbloqueas contenido avanzado y accedes a
                  beneficios exclusivos de la plataforma.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: Nuestro Enfoque */}
        <section className="py-20 px-6" style={{ background: "var(--bg-secondary)" }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Nuestro Enfoque de Aprendizaje
              </h2>
              <p style={{ color: "var(--text-tertiary)" }}>4 pilares que hacen funcionar el método Skillea</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: BookOpen,
                  color: "#10b981",
                  bg: "rgba(16,185,129,0.15)",
                  title: "Aprendizaje Estructurado",
                  desc: "Curriculum diseñado como un sistema de módulos progresivos. Cada módulo tiene objetivos claros, métricas de éxito y criterios de completación.",
                },
                {
                  icon: Zap,
                  color: "var(--amber-primary)",
                  bg: "rgba(245,166,35,0.15)",
                  title: "Aplicación Práctica",
                  desc: "Proyectos y ejercicios que replican desafíos reales de la industria. Aprendes haciendo, no solo leyendo o viendo videos.",
                },
                {
                  icon: TrendingUp,
                  color: "var(--blue-primary)",
                  bg: "rgba(126,200,227,0.15)",
                  title: "Seguimiento de Progreso",
                  desc: "Registra cada logro, desbloquea módulos avanzados y visualiza tu desarrollo. Un sistema que celebra cada paso completado.",
                },
                {
                  icon: Users,
                  color: "#C084FC",
                  bg: "rgba(192,132,252,0.15)",
                  title: "Comunidad Global",
                  desc: "Conéctate con otros profesionales de LATAM. Guilds, colaboración en proyectos, y networking integrado en la plataforma.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl p-7"
                  style={{
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: item.bg }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 4: Qué Vas a Lograr */}
        <section className="py-20 px-6" style={{ background: "var(--bg-primary)" }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Qué Vas a Lograr
              </h2>
              <p style={{ color: "var(--text-tertiary)" }}>
                Habilidades concretas que aumentan tu empleabilidad en el mercado global
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: Users,
                  color: "var(--amber-primary)",
                  bg: "rgba(245,166,35,0.15)",
                  title: "Marca Personal Efectiva",
                  desc: "Posicionamiento profesional en LinkedIn y presencia digital que atraiga oportunidades.",
                },
                {
                  icon: Network,
                  color: "var(--blue-primary)",
                  bg: "rgba(126,200,227,0.15)",
                  title: "Networking Estratégico",
                  desc: "Construye relaciones profesionales de alto valor que abran puertas a oportunidades globales.",
                },
                {
                  icon: Briefcase,
                  color: "#10b981",
                  bg: "rgba(16,185,129,0.15)",
                  title: "Gestión de Proyectos",
                  desc: "Metodologías ágiles y herramientas para entregar resultados consistentes.",
                },
                {
                  icon: BarChart,
                  color: "#C084FC",
                  bg: "rgba(192,132,252,0.15)",
                  title: "Análisis de Datos",
                  desc: "Toma de decisiones basada en evidencia y comprensión de métricas clave.",
                },
                {
                  icon: FileText,
                  color: "var(--amber-primary)",
                  bg: "rgba(245,166,35,0.15)",
                  title: "Portfolio Profesional",
                  desc: "Proyectos documentados que demuestran tu expertise a empleadores.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl p-6"
                  style={{
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: item.bg }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Button
                asChild
                variant="outline"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "var(--text-primary)", background: "transparent" }}
              >
                <Link to="/study-catalog">Ver Contenido Completo</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* SECCIÓN 5: Personaliza tu Camino */}
        <section className="py-20 px-6" style={{ background: "var(--bg-secondary)" }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              Personaliza tu Camino
            </h2>
            <p className="mb-12" style={{ color: "var(--text-tertiary)" }}>
              A medida que avanzas, puedes enfocarte en desarrollo generalista o
              especialización técnica según tus objetivos profesionales.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div
                className="rounded-2xl p-8 text-left"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                  Perfil Generalista
                </h3>
                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                  Para roles que requieren visión amplia: product management, consultoría,
                  liderazgo de equipos.
                </p>
              </div>
              <div
                className="rounded-2xl p-8 text-left"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                  Perfil Especialista
                </h3>
                <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                  Para roles que requieren expertise profundo: ingeniería, ciencia de datos,
                  arquitectura técnica.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PUENTE VISUAL */}
        <div className="py-12 px-6 text-center" style={{ background: "var(--bg-secondary)" }}>
          <div className="max-w-xl mx-auto">
            <div
              className="w-px h-10 mx-auto mb-5"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, rgba(255,255,255,0.15))",
              }}
            />
            <div
              className="inline-flex items-center gap-3 rounded-2xl px-6 py-4"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid var(--border-light)",
              }}
            >
              <span className="text-xl">⚙️</span>
              <div className="text-left">
                <div className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                  ¿Cómo funciona el sistema?
                </div>
                <div className="text-xs" style={{ color: "#64748b" }}>
                  Fases, XP, BOSS nodes y mecánicas de progresión
                </div>
              </div>
              <ChevronDown className="w-4 h-4 animate-bounce" style={{ color: "#64748b" }} />
            </div>
            <div
              className="w-px h-10 mx-auto mt-5"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.15), transparent)",
              }}
            />
          </div>
        </div>

        {/* SECCIÓN 6: Roadmap de Fases */}
        <section
          className="py-20 px-6"
          style={{
            background: "rgba(27,42,107,0.12)",
            borderTop: "1px solid rgba(126,200,227,0.08)",
          }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
                style={{
                  background: "rgba(126,200,227,0.08)",
                  border: "1px solid rgba(126,200,227,0.15)",
                }}
              >
                <span
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "var(--blue-primary)" }}
                >
                  Sistema de Fases
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Tu Camino en la Academia
              </h2>
              <p style={{ color: "var(--text-tertiary)" }}>4 fases progresivas de desarrollo profesional</p>
            </div>

            <div className="relative">
              <div
                className="absolute top-9 h-0.5"
                style={{
                  left: "12.5%",
                  right: "12.5%",
                  background:
                    "linear-gradient(to right, #7EC8E3, rgba(245,166,35,0.4), rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
                }}
              />

              <div className="grid grid-cols-4 gap-4">
                {/* FASE 0 */}
                <div className="flex flex-col items-center">
                  <div
                    className="relative w-[72px] h-[72px] rounded-full flex flex-col items-center justify-center mb-5 z-10"
                    style={{
                      border: "2px solid #7EC8E3",
                      background: "#1B2A6B",
                      boxShadow: "0 0 20px rgba(126,200,227,0.25)",
                    }}
                  >
                    <span
                      className="text-[9px] font-semibold tracking-wider"
                      style={{ color: "var(--blue-primary)" }}
                    >
                      FASE
                    </span>
                    <span className="text-2xl font-black" style={{ color: "var(--blue-primary)" }}>
                      0
                    </span>
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "var(--blue-primary)" }}
                    >
                      <Check className="w-3 h-3" style={{ color: "var(--bg-secondary)" }} strokeWidth={3} />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                      El Despertar
                    </div>
                    <div className="text-xs space-y-1" style={{ color: "#64748b" }}>
                      <div>1 nodo (Quiz)</div>
                      <div>~10 minutos</div>
                      <div style={{ color: "var(--blue-primary)" }}>Resultado: Tu arquetipo</div>
                    </div>
                  </div>
                </div>

                {/* FASE 1 */}
                <div className="flex flex-col items-center">
                  <div
                    className="relative w-[72px] h-[72px] rounded-full flex flex-col items-center justify-center mb-5 z-10"
                    style={{
                      border: "2px solid #F5A623",
                      background: "#1B2A6B",
                      boxShadow: "0 0 24px rgba(245,166,35,0.35)",
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{
                        border: "2px solid rgba(245,166,35,0.25)",
                        animationDuration: "2.5s",
                      }}
                    />
                    <span
                      className="text-[9px] font-semibold tracking-wider"
                      style={{ color: "var(--amber-primary)" }}
                    >
                      FASE
                    </span>
                    <span className="text-2xl font-black" style={{ color: "var(--amber-primary)" }}>
                      1
                    </span>
                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5"
                      style={{ background: "var(--amber-primary)" }}
                    >
                      <span className="text-[8px] font-black" style={{ color: "var(--bg-secondary)" }}>
                        ACTIVO
                      </span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                      Foundation
                    </div>
                    <div className="text-xs space-y-1" style={{ color: "#64748b" }}>
                      <div>4 paths × 5 nodos</div>
                      <div>4 BOSS nodes</div>
                      <div style={{ color: "var(--amber-primary)" }}>Nivel esperado: 15</div>
                    </div>
                  </div>
                </div>

                {/* FASE 2 */}
                <div className="flex flex-col items-center" style={{ opacity: 0.4 }}>
                  <div
                    className="relative w-[72px] h-[72px] rounded-full flex flex-col items-center justify-center mb-5 z-10"
                    style={{
                      border: "2px dashed rgba(255,255,255,0.2)",
                      background: "rgba(255,255,255,0.03)",
                    }}
                  >
                    <Lock className="w-4 h-4 mb-0.5" style={{ color: "#475569" }} />
                    <span
                      className="text-[9px] font-semibold tracking-wider"
                      style={{ color: "#475569" }}
                    >
                      FASE
                    </span>
                    <span className="text-2xl font-black" style={{ color: "#475569" }}>
                      2
                    </span>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold mb-2" style={{ color: "#475569" }}>
                      Specialization
                    </div>
                    <div className="text-xs space-y-1" style={{ color: "#334155" }}>
                      <div>1 clase elegida</div>
                      <div>4 paths especializados</div>
                      <div>Nivel requerido: 15</div>
                    </div>
                  </div>
                </div>

                {/* FASE 3 */}
                <div className="flex flex-col items-center" style={{ opacity: 0.2 }}>
                  <div
                    className="relative w-[72px] h-[72px] rounded-full flex flex-col items-center justify-center mb-5 z-10"
                    style={{
                      border: "2px dashed rgba(255,255,255,0.1)",
                      background: "var(--bg-secondary)",
                    }}
                  >
                    <Lock className="w-4 h-4 mb-0.5" style={{ color: "#334155" }} />
                    <span
                      className="text-[9px] font-semibold tracking-wider"
                      style={{ color: "#334155" }}
                    >
                      FASE
                    </span>
                    <span className="text-2xl font-black" style={{ color: "#334155" }}>
                      3
                    </span>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold mb-2" style={{ color: "#334155" }}>
                      Mastery
                    </div>
                    <div className="text-xs space-y-1" style={{ color: "#1e293b" }}>
                      <div>Guild system</div>
                      <div>Proyectos reales</div>
                      <div>Nivel requerido: 30</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 7: Paths de Fase 1 */}
        <section
          className="py-20 px-6"
          style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-light)" }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-4">
              <h2 className="text-3xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Paths de Fase 1
              </h2>
              <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-tertiary)" }}>
                La fase inicial incluye paths fundamentales de competencias base. El catálogo
                evoluciona regularmente.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-10">
              {[
                {
                  id: "IDENTITY",
                  name: "Marca Personal",
                  color: "#f43f5e",
                  bg: "rgba(244,63,94,0.15)",
                  border: "rgba(244,63,94,0.2)",
                  icon: Users,
                  desc: "Construye tu identidad profesional digital y posicionamiento online.",
                  tags: ["LinkedIn", "Branding", "Storytelling", "Portfolio"],
                },
                {
                  id: "VANGUARD",
                  name: "Comunicación Global",
                  color: "#3b82f6",
                  bg: "rgba(59,130,246,0.15)",
                  border: "rgba(59,130,246,0.2)",
                  icon: Globe,
                  desc: "Comunicación profesional para entornos multiculturales.",
                  tags: ["Business English", "Emails", "Presentations", "Meetings"],
                },
                {
                  id: "GHOST",
                  name: "Entrega y Ejecución",
                  color: "#8b5cf6",
                  bg: "rgba(139,92,246,0.15)",
                  border: "rgba(139,92,246,0.2)",
                  icon: Zap,
                  desc: "Metodologías ágiles y entrega consistente de resultados.",
                  tags: ["Agile", "PM", "No-Code", "QA"],
                },
                {
                  id: "ORACLE",
                  name: "Estrategia de Mercado",
                  color: "#10b981",
                  bg: "rgba(16,185,129,0.15)",
                  border: "rgba(16,185,129,0.2)",
                  icon: Target,
                  desc: "Visión estratégica, análisis de datos y toma de decisiones.",
                  tags: ["Research", "Data", "Strategy", "BI"],
                },
              ].map((path) => (
                <div
                  key={path.id}
                  className="rounded-xl p-6 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "var(--bg-primary)",
                    border: `1px solid ${path.border}`,
                  }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: path.bg }}
                    >
                      <path.icon className="w-4 h-4" style={{ color: path.color }} />
                    </div>
                    <div>
                      <div
                        className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                        style={{ color: path.color }}
                      >
                        {path.id}
                      </div>
                      <div className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                        {path.name}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mb-4" style={{ color: "var(--text-tertiary)" }}>
                    {path.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {path.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: "var(--bg-primary)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          color: "#64748b",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-xs mt-6" style={{ color: "#334155" }}>
              El catálogo evoluciona según demandas del mercado.
            </p>
          </div>
        </section>

        {/* SECCIÓN 8: Sistema de Progresión */}
        <section
          className="py-20 px-6"
          style={{ background: "var(--bg-primary)", borderTop: "1px solid var(--border-light)" }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Sistema de Progresión
              </h2>
              <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                Mecánicas de gamificación que registran y recompensan tu avance
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Nodos y XP */}
              <div
                className="rounded-2xl p-7"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-2 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <Star className="w-5 h-5" style={{ color: "var(--amber-primary)" }} />
                  Nodos y XP
                </h3>
                <p className="text-sm mb-5" style={{ color: "var(--text-tertiary)" }}>
                  Cada nodo completado otorga XP. Acumula para subir de nivel.
                </p>
                <div className="space-y-2.5">
                  {[
                    { label: "Nodo Regular", xp: "50-90 XP", dot: "var(--text-tertiary)" },
                    { label: "Side Quest", xp: "75-130 XP", dot: "#3b82f6" },
                    { label: "Challenge", xp: "100-180 XP", dot: "#8b5cf6" },
                    { label: "BOSS Node", xp: "200-350 XP", dot: "var(--amber-primary)" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-lg px-4 py-2.5"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: item.dot }}
                        />
                        <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                          {item.label}
                        </span>
                      </div>
                      <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                        {item.xp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Niveles y SP */}
              <div
                className="rounded-2xl p-7"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-2 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <TrendingUp className="w-5 h-5" style={{ color: "var(--blue-primary)" }} />
                  Niveles y Skill Points
                </h3>
                <p className="text-sm mb-5" style={{ color: "var(--text-tertiary)" }}>
                  Cada nivel otorga Skill Points para tu árbol de habilidades.
                </p>
                <div className="space-y-2.5">
                  {[
                    { range: "Nivel 1-4", sp: "1 SP por nivel" },
                    { range: "Nivel 5-9", sp: "2 SP por nivel" },
                    { range: "Nivel 10-14", sp: "3 SP por nivel" },
                    { range: "Nivel 15+", sp: "4 SP por nivel" },
                  ].map((item) => (
                    <div
                      key={item.range}
                      className="flex items-center justify-between rounded-lg px-4 py-2.5"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                        {item.range}
                      </span>
                      <span className="text-sm font-bold" style={{ color: "var(--blue-primary)" }}>
                        {item.sp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* BOSS Nodes y Traits */}
              <div
                className="rounded-2xl p-7"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid rgba(245,166,35,0.2)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-2 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <Trophy className="w-5 h-5" style={{ color: "var(--amber-primary)" }} />
                  BOSS Nodes y Traits
                </h3>
                <p className="text-sm mb-5" style={{ color: "var(--text-tertiary)" }}>
                  Al final de cada path hay un BOSS node. Derrotarlo otorga un Trait
                  permanente.
                </p>
                <div
                  className="rounded-xl p-4"
                  style={{
                    background: "rgba(27,42,107,0.5)",
                    border: "1px solid rgba(245,166,35,0.25)",
                  }}
                >
                  <div
                    className="text-xs font-semibold uppercase tracking-wider mb-3"
                    style={{ color: "var(--amber-primary)" }}
                  >
                    Ejemplo de Trait
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                      style={{ background: "rgba(245,166,35,0.2)" }}
                    >
                      🎯
                    </div>
                    <div>
                      <div className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                        Arquitecto de Identidad
                      </div>
                      <div className="text-xs" style={{ color: "var(--amber-primary)" }}>
                        +15% XP en todos los nodos de IDENTITY
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Streaks */}
              <div
                className="rounded-2xl p-7"
                style={{
                  background: "var(--bg-primary)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-2 flex items-center gap-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  <Flame className="w-5 h-5" style={{ color: "#f97316" }} />
                  Streaks y Bonificaciones
                </h3>
                <p className="text-sm mb-5" style={{ color: "var(--text-tertiary)" }}>
                  Días consecutivos activos multiplican tu XP ganado.
                </p>
                <div className="space-y-2.5">
                  {[
                    { days: "3 días consecutivos", bonus: "+10% XP", fires: "🔥" },
                    { days: "7 días consecutivos", bonus: "+20% XP", fires: "🔥🔥" },
                    { days: "14 días consecutivos", bonus: "+30% XP", fires: "🔥🔥🔥" },
                    { days: "30+ días consecutivos", bonus: "+50% XP", fires: "🔥🔥🔥🔥" },
                  ].map((item) => (
                    <div
                      key={item.days}
                      className="flex items-center justify-between rounded-lg px-4 py-2.5"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{item.fires}</span>
                        <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                          {item.days}
                        </span>
                      </div>
                      <span className="text-sm font-bold" style={{ color: "#f97316" }}>
                        {item.bonus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 9: CTA Final */}
        <section
          className="py-20 px-6"
          style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-light)" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
              ¿Listo para Impulsar tu Carrera?
            </h2>
            <p className="text-xl mb-10" style={{ color: "var(--text-tertiary)" }}>
              Comienza con una evaluación de perfil y descubre tu ruta personalizada hacia el
              éxito profesional global.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild style={{ background: "#10b981", color: "white" }}>
                <Link to="/diagnostic">
                  Comenzar Evaluación <ArrowRight size={16} className="ml-2" />
                </Link>
              </Button>
              <Button
                asChild
                style={{
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "var(--text-primary)",
                  background: "transparent",
                }}
              >
                <Link to="/study-catalog">Explorar Contenido</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Academy;
