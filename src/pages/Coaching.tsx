import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Lock, ArrowRight, Target, Map, MessageSquare, Zap } from "lucide-react";

const CoachingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <SEO
        title="Coaching 1:1 | Beneficio exclusivo Skillea"
        description="El coaching profesional 1:1 es un reward exclusivo desbloqueado al completar paths en Skillea."
        path="/coaching"
      />
      <Navbar />
      <main className="flex-grow text-white">
        {/* Hero */}
        <section className="relative overflow-hidden py-20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2">
                <Lock className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-amber-300 font-semibold">Beneficio Exclusivo</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Coaching Profesional{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                1:1
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              Sesiones personalizadas de coaching profesional con expertos. Un reward exclusivo
              para quienes demuestran compromiso completando paths completos.
            </p>

            <div className="inline-flex items-center gap-3 bg-slate-800/50 border border-slate-700 rounded-lg px-6 py-3">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center">
                <Lock className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Actualmente Bloqueado</div>
                <div className="text-xs text-slate-400">Completa tu primer path para desbloquear</div>
              </div>
            </div>
          </div>
        </section>

        {/* Cómo Desbloquear */}
        <section className="py-20 bg-slate-900/50 border-y border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">
                Cómo Desbloquear tu Primera Sesión
              </h2>
              <p className="text-lg text-slate-400">
                El coaching es un reward para quienes demuestran compromiso con su desarrollo
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="relative">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-emerald-400">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Completa un Path</h3>
                  <p className="text-slate-300 mb-4">
                    Termina todos los módulos de cualquier path de Fase 1 (IDENTITY, VANGUARD, GHOST u ORACLE).
                  </p>
                  <div className="text-sm text-slate-500">~20 horas de contenido aplicado</div>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="w-8 h-8 text-slate-700" />
                </div>
              </div>

              <div className="relative">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-blue-400">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Desbloquea el Reward</h3>
                  <p className="text-slate-300 mb-4">
                    Al completar el path, recibirás una notificación confirmando que desbloqueaste tu primera sesión de coaching.
                  </p>
                  <div className="text-sm text-slate-500">Validación automática</div>
                </div>
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="w-8 h-8 text-slate-700" />
                </div>
              </div>

              <div>
                <div className="bg-slate-800 border border-amber-700 rounded-xl p-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-amber-400">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">Agenda tu Sesión</h3>
                  <p className="text-slate-300 mb-4">
                    Accede al calendario y elige el horario que mejor te funcione para tu sesión 1:1 de 60 minutos.
                  </p>
                  <div className="text-sm text-slate-500">Sesión de 60 min</div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button
                size="lg"
                asChild
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
              >
                <Link to="/study-catalog">Ver mi Progreso en Paths</Link>
              </Button>
              <p className="text-sm text-slate-500 mt-4">
                Revisa qué tan cerca estás de desbloquear tu primera sesión
              </p>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">
                Qué Incluye una Sesión de Coaching
              </h2>
              <p className="text-lg text-slate-400">
                Sesiones diseñadas para maximizar tu crecimiento profesional
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Target,
                  color: "from-rose-500/20 to-pink-500/20",
                  iconColor: "text-rose-400",
                  title: "Diagnóstico Personalizado",
                  desc: "Revisamos tu situación actual, objetivos y desafíos específicos en tu carrera profesional.",
                },
                {
                  icon: Map,
                  color: "from-blue-500/20 to-cyan-500/20",
                  iconColor: "text-blue-400",
                  title: "Plan de Acción Estratégico",
                  desc: "Construimos una hoja de ruta clara con pasos concretos para los próximos 3-6 meses.",
                },
                {
                  icon: MessageSquare,
                  color: "from-violet-500/20 to-purple-500/20",
                  iconColor: "text-violet-400",
                  title: "Feedback Directo y Honesto",
                  desc: "Identificamos fortalezas, áreas de mejora y oportunidades que quizás no habías considerado.",
                },
                {
                  icon: Zap,
                  color: "from-emerald-500/20 to-teal-500/20",
                  iconColor: "text-emerald-400",
                  title: "Recursos Accionables",
                  desc: "Recibes templates, frameworks y recursos específicos para implementar cambios inmediatamente.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center`}
                    >
                      <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-20 bg-slate-900/50 border-t border-slate-800">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold text-white mb-6">
              ¿Listo para Desbloquear Coaching?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Empieza completando tu primer path. El coaching te está esperando al final.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
              >
                <Link to="/study-catalog">Ver Paths Disponibles</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent text-white border-slate-600 hover:bg-slate-800"
              >
                <Link to="/academy">Conocer Skillea</Link>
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
