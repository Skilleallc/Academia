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
  Globe,
  TrendingUp,
  Users,
} from "lucide-react";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  const { isAdmin } = useAuth();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
      <SEO
        title="Skillea | Desarrollo profesional para LATAM"
        description="Plataforma de upskilling gamificada para profesionales latinoamericanos que quieren competir y destacar en el mercado global."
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
          className="relative overflow-hidden min-h-[85vh] flex items-center py-20"
          style={{ background: "linear-gradient(180deg, #FFFFFF 0%, var(--bg-secondary) 100%)" }}
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl -z-10" style={{ background: "rgba(37,99,235,0.06)" }} />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl -z-10" style={{ background: "rgba(245,158,11,0.06)" }} />

          <div className="max-w-5xl mx-auto text-center px-6">
            <div className="inline-block mb-6">
              <div
                className="flex items-center gap-2 rounded-full px-4 py-2"
                style={{
                  background: "var(--blue-soft)",
                  border: "1px solid var(--blue-border)",
                }}
              >
                <Sparkles className="w-4 h-4" style={{ color: "var(--blue-primary)" }} />
                <span className="text-sm font-semibold" style={{ color: "var(--blue-primary)" }}>
                  Plataforma de Desarrollo Profesional
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: "var(--text-primary)" }}>
              Desarrolla las Habilidades que el{" "}
              <span style={{ color: "var(--blue-primary)" }}>Mercado Global</span>{" "}
              Demanda
            </h1>

            <p className="text-xl mb-10 leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Skillea es la plataforma de upskilling para profesionales latinoamericanos
              que quieren competir y destacar en el mercado internacional.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-primary hover:bg-primary-hover text-primary-foreground px-8">
                <Link to="/academy">
                  Explorar la Academia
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
                <Link to="/academy#diagnostic">Descubrir mi Perfil</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 2. STATS */}
        <section
          className="py-12"
          style={{
            background: "var(--bg-primary)",
            borderTop: "1px solid var(--border-light)",
            borderBottom: "1px solid var(--border-light)",
          }}
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { v: "50+", l: "Habilidades Prácticas", c: "var(--blue-primary)" },
                { v: "100+", l: "Ejercicios Aplicados", c: "var(--emerald-primary)" },
                { v: "15+", l: "Proyectos de Portfolio", c: "var(--amber-primary)" },
                { v: "LATAM", l: "Diseñado para ti", c: "var(--blue-primary)" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-4xl font-bold mb-2" style={{ color: s.c }}>{s.v}</div>
                  <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. QUÉ ES SKILLEA */}
        <section className="py-24" style={{ background: "var(--bg-primary)" }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                  No otro curso online.
                  <br />
                  <span style={{ color: "var(--blue-primary)" }}>Un sistema de desarrollo real.</span>
                </h2>
                <p className="text-lg mb-8 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  Skillea combina contenido práctico, seguimiento de progreso y
                  un sistema de rutas estructuradas para que aprendas con dirección
                  y puedas medir tu avance en todo momento.
                </p>

                <div className="space-y-4">
                  {[
                    "Aprende con rutas estructuradas, no cursos sueltos",
                    "Construye proyectos reales que van a tu portfolio",
                    "Sistema de progreso que mantiene tu motivación alta",
                    "Diseñado específicamente para el profesional LATAM",
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--emerald-primary)" }} />
                      <span style={{ color: "var(--text-secondary)" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div
                  className="rounded-2xl p-8"
                  style={{
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-light)",
                    boxShadow: "var(--shadow-md)",
                  }}
                >
                  <div className="text-xs uppercase tracking-wide mb-6" style={{ color: "var(--text-tertiary)" }}>
                    Tu progreso en la plataforma
                  </div>

                  <div className="space-y-4">
                    {[
                      { label: "Identidad Profesional", val: "4/5", color: "var(--blue-primary)", pct: "80%" },
                      { label: "Comunicación", val: "3/5", color: "var(--blue-primary)", pct: "60%" },
                      { label: "Ejecución", val: "1/5", color: "var(--amber-primary)", pct: "20%" },
                      { label: "Estrategia", val: "0/5", color: "var(--text-tertiary)", pct: "0%" },
                    ].map((r) => (
                      <div key={r.label}>
                        <div className="flex justify-between text-sm mb-2">
                          <span style={{ color: "var(--text-secondary)" }}>{r.label}</span>
                          <span style={{ color: r.color, fontWeight: 600 }}>{r.val}</span>
                        </div>
                        <div className="h-2 rounded-full" style={{ background: "var(--bg-tertiary)" }}>
                          <div className="h-2 rounded-full" style={{ width: r.pct, background: r.color }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 flex items-center gap-3" style={{ borderTop: "1px solid var(--border-light)" }}>
                    <div className="flex-1">
                      <div className="text-xs mb-1" style={{ color: "var(--text-tertiary)" }}>Nivel actual</div>
                      <div className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>8</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs mb-1" style={{ color: "var(--text-tertiary)" }}>XP total</div>
                      <div className="text-2xl font-bold" style={{ color: "var(--amber-primary)" }}>640</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs mb-1" style={{ color: "var(--text-tertiary)" }}>Racha</div>
                      <div className="text-2xl font-bold" style={{ color: "var(--emerald-primary)" }}>7 días</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CÓMO FUNCIONA */}
        <section
          className="py-24"
          style={{
            background: "var(--bg-secondary)",
            borderTop: "1px solid var(--border-light)",
            borderBottom: "1px solid var(--border-light)",
          }}
        >
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Así Funciona</h2>
              <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                Tres pasos para empezar tu desarrollo profesional
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  n: "1",
                  title: "Descubre tu Perfil",
                  desc: "Completa una evaluación inicial y obtén una ruta personalizada según tus objetivos y experiencia.",
                  soft: "var(--blue-soft)",
                  border: "var(--blue-border)",
                  text: "var(--blue-primary)",
                },
                {
                  n: "2",
                  title: "Aprende y Construye",
                  desc: "Avanza por módulos prácticos. Cada ejercicio completado suma a tu portfolio y a tu progreso.",
                  soft: "var(--amber-soft)",
                  border: "var(--amber-border)",
                  text: "var(--amber-hover)",
                },
                {
                  n: "3",
                  title: "Demuestra tu Valor",
                  desc: "Comparte tu progreso, portfolio y perfil con empleadores o clientes internacionales.",
                  soft: "var(--emerald-soft)",
                  border: "var(--emerald-border)",
                  text: "var(--emerald-hover)",
                },
              ].map((s) => (
                <div key={s.n} className="text-center">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    style={{ background: s.soft, border: `1px solid ${s.border}` }}
                  >
                    <span className="text-2xl font-bold" style={{ color: s.text }}>{s.n}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                  <p style={{ color: "var(--text-secondary)" }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PARA QUIÉN */}
        <section className="py-24" style={{ background: "var(--bg-primary)" }}>
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                ¿Para Quién es Skillea?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { Icon: Briefcase, color: "var(--blue-primary)", title: "Profesionales con 2-8 años de experiencia", desc: "Que quieren dar el salto a roles internacionales o remotos y necesitan fortalecer su perfil y habilidades clave." },
                { Icon: Globe, color: "var(--emerald-primary)", title: "Profesionales que trabajan con equipos globales", desc: "Que necesitan mejorar comunicación, visibilidad y capacidad de ejecución en contextos multiculturales." },
                { Icon: TrendingUp, color: "var(--amber-primary)", title: "Freelancers y consultores independientes", desc: "Que quieren posicionarse mejor, atraer clientes internacionales y cobrar lo que realmente valen." },
                { Icon: Users, color: "var(--blue-primary)", title: "Empresas que quieren desarrollar su talento", desc: "Que buscan preparar a sus equipos para operar eficientemente en mercados y clientes internacionales." },
              ].map(({ Icon, color, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl p-8 transition-all duration-200 hover:-translate-y-1"
                  style={{
                    background: "var(--bg-primary)",
                    border: "1px solid var(--border-light)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <Icon className="w-10 h-10 mb-4" style={{ color }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>{title}</h3>
                  <p style={{ color: "var(--text-secondary)" }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CTA FINAL */}
        <section
          className="py-24"
          style={{
            background: "var(--bg-secondary)",
            borderTop: "1px solid var(--border-light)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center px-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
              Empieza a construir tu perfil profesional global
            </h2>
            <p className="text-xl mb-10" style={{ color: "var(--text-secondary)" }}>
              Descubre en qué punto estás y qué camino tomar para llegar a donde quieres estar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-primary hover:bg-primary-hover text-primary-foreground">
                <Link to="/academy">
                  Explorar la Academia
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
                <Link to="/asesoria">Conocer Asesoría</Link>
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
