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
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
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
        <section className="relative overflow-hidden min-h-[85vh] flex items-center py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-10" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />

          <div className="max-w-5xl mx-auto text-center px-6">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-emerald-300 font-semibold">
                  Plataforma de Desarrollo Profesional
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Desarrolla las Habilidades que el{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Mercado Global
              </span>{" "}
              Demanda
            </h1>

            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              Skillea es la plataforma de upskilling para profesionales latinoamericanos
              que quieren competir y destacar en el mercado internacional.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8">
                <Link to="/academy">
                  Explorar la Academia
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-slate-600 text-slate-200 bg-transparent hover:bg-slate-800 hover:text-white">
                <Link to="/academy#diagnostic">Descubrir mi Perfil</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 2. STATS */}
        <section className="py-12 border-y border-slate-800 bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-emerald-400 mb-2">50+</div>
                <div className="text-sm text-slate-400">Habilidades Prácticas</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">100+</div>
                <div className="text-sm text-slate-400">Ejercicios Aplicados</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-violet-400 mb-2">15+</div>
                <div className="text-sm text-slate-400">Proyectos de Portfolio</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-400 mb-2">LATAM</div>
                <div className="text-sm text-slate-400">Diseñado para ti</div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. QUÉ ES SKILLEA */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  No otro curso online.
                  <br />
                  <span className="text-emerald-400">Un sistema de desarrollo real.</span>
                </h2>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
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
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700">
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-6">
                    Tu progreso en la plataforma
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Presencia Profesional</span>
                        <span className="text-emerald-400">4/5</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full">
                        <div className="h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full w-4/5"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Comunicación Global</span>
                        <span className="text-blue-400">3/5</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full">
                        <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full w-3/5"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Gestión y Entrega</span>
                        <span className="text-violet-400">1/5</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full">
                        <div className="h-2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full w-1/5"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300">Pensamiento Estratégico</span>
                        <span className="text-slate-500">0/5</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full"></div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-700 flex items-center gap-3">
                    <div className="flex-1">
                      <div className="text-xs text-slate-500 mb-1">Nivel actual</div>
                      <div className="text-2xl font-bold text-white">8</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-slate-500 mb-1">XP total</div>
                      <div className="text-2xl font-bold text-emerald-400">640</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-slate-500 mb-1">Racha</div>
                      <div className="text-2xl font-bold text-orange-400">7 días</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CÓMO FUNCIONA */}
        <section className="py-24 bg-slate-900/50 border-y border-slate-800">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Así Funciona</h2>
              <p className="text-lg text-slate-400">
                Tres pasos para empezar tu desarrollo profesional
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  n: "1",
                  color: "emerald",
                  title: "Descubre tu Perfil",
                  desc: "Completa una evaluación inicial y obtén una ruta personalizada según tus objetivos y experiencia.",
                  bg: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
                  text: "text-emerald-400",
                },
                {
                  n: "2",
                  title: "Aprende y Construye",
                  desc: "Avanza por módulos prácticos. Cada ejercicio completado suma a tu portfolio y a tu progreso.",
                  bg: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
                  text: "text-blue-400",
                },
                {
                  n: "3",
                  title: "Demuestra tu Valor",
                  desc: "Comparte tu progreso, portfolio y perfil con empleadores o clientes internacionales.",
                  bg: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
                  text: "text-violet-400",
                },
              ].map((s) => (
                <div key={s.n} className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${s.bg} border rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                    <span className={`text-2xl font-bold ${s.text}`}>{s.n}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-slate-400">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PARA QUIÉN */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">
                ¿Para Quién es Skillea?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
                <Briefcase className="w-10 h-10 text-emerald-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">
                  Profesionales con 2-8 años de experiencia
                </h3>
                <p className="text-slate-400">
                  Que quieren dar el salto a roles internacionales o remotos
                  y necesitan fortalecer su perfil y habilidades clave.
                </p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
                <Globe className="w-10 h-10 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">
                  Profesionales que trabajan con equipos globales
                </h3>
                <p className="text-slate-400">
                  Que necesitan mejorar comunicación, visibilidad y capacidad
                  de ejecución en contextos multiculturales.
                </p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
                <TrendingUp className="w-10 h-10 text-violet-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">
                  Freelancers y consultores independientes
                </h3>
                <p className="text-slate-400">
                  Que quieren posicionarse mejor, atraer clientes internacionales
                  y cobrar lo que realmente valen.
                </p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8">
                <Users className="w-10 h-10 text-orange-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">
                  Empresas que quieren desarrollar su talento
                </h3>
                <p className="text-slate-400">
                  Que buscan preparar a sus equipos para operar eficientemente
                  en mercados y clientes internacionales.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CTA FINAL */}
        <section className="py-24 bg-slate-900/50 border-t border-slate-800">
          <div className="max-w-3xl mx-auto text-center px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Empieza a construir tu perfil profesional global
            </h2>
            <p className="text-xl text-slate-300 mb-10">
              Descubre en qué punto estás y qué camino tomar para llegar a donde
              quieres estar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white">
                <Link to="/academy">
                  Explorar la Academia
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-slate-600 text-slate-200 bg-transparent hover:bg-slate-800 hover:text-white">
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
