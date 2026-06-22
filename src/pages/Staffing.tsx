import { Link } from "react-router-dom";
import { Users, Zap, TrendingUp, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const Staffing = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-secondary)" }}>
      <SEO
        title="Staffing & Recruitment | Skillea"
        description="Conectamos empresas con talento LATAM validado. Proceso curado de evaluación técnica, humana y cultural."
        path="/staffing"
      />
      <Navbar />

      {/* Hero */}
      <section className="scroll-reveal pt-28 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-[#F5A623] rounded-full animate-pulse" />
            <span className="text-sm text-slate-300 font-medium">
              Staffing & Recruitment
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Conectamos empresas con{" "}
            <span className="text-[#7EC8E3]">talento validado</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Un proceso curado de evaluación integral, enfocado en skills
            técnicas, capacidades humanas, fit cultural y alineación personal
            con el rol.
          </p>
        </div>
      </section>

      {/* 3 Pilares */}
      <section className="scroll-reveal py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-5">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Talento Validado
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Profesionales evaluados por habilidades técnicas, experiencia en
              proyectos y ajuste cultural.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 bg-[#F5A623]/20 rounded-xl flex items-center justify-center mb-5">
              <Zap className="w-6 h-6 text-[#F5A623]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Integración Rápida
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Onboarding y alineación para que el talento aporte valor desde la
              primera semana.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-5">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Seguimiento Continuo
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Acompañamos con métricas, feedback y optimización de la
              colaboración entre equipos.
            </p>
          </div>
        </div>
      </section>

      {/* Modalidades */}
      <section className="scroll-reveal py-8 px-6">
        <div className="max-w-5xl mx-auto flex gap-3 justify-center flex-wrap">
          {["On-site", "Híbrido", "Remoto"].map((m) => (
            <span
              key={m}
              className="bg-white/5 border border-white/15 text-slate-300 text-sm font-medium px-6 py-2.5 rounded-full hover:bg-white/10 hover:text-white transition-all duration-200 cursor-default"
            >
              {m}
            </span>
          ))}
        </div>
      </section>

      {/* Perfiles */}
      <section
        className="scroll-reveal py-20 px-6 mt-12"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">
              Perfiles que Conectamos
            </h2>
            <p className="text-slate-400">
              Talento LATAM para roles clave en empresas globales
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-[#7EC8E3]/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#7EC8E3]/15 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-[#7EC8E3]" />
                </div>
                <h3 className="text-xl font-bold text-white">Talento IT</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Desarrolladores de software",
                  "Ingenieros de datos",
                  "DevOps / Cloud",
                  "QA / Testing",
                  "Soporte técnico",
                ].map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-3 text-slate-300 text-sm"
                  >
                    <div className="w-1.5 h-1.5 bg-[#7EC8E3] rounded-full flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 border border-[#F5A623]/30 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#F5A623]/15 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#F5A623]" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Talento Business & Growth
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Ventas y desarrollo de negocios",
                  "Marketing digital y estratégico",
                  "Operaciones y administración",
                  "Customer Success / Soporte",
                  "Roles comerciales y de gestión",
                ].map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-3 text-slate-300 text-sm"
                  >
                    <div className="w-1.5 h-1.5 bg-[#F5A623] rounded-full flex-shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="scroll-reveal py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-4">
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                Proceso
              </span>
            </div>
            <h2 className="text-4xl font-bold text-white">Nuestro Proceso</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            {[
              {
                num: "01",
                title: "Llamada de alineación",
                desc: "Definimos contexto, necesidades y criterios del rol.",
              },
              {
                num: "02",
                title: "Evaluación de candidatos",
                desc: "Filtramos competencias técnicas y conductuales.",
              },
              {
                num: "03",
                title: "Presentación y coordinación",
                desc: "Compartimos perfiles validados y organizamos entrevistas.",
              },
              {
                num: "04",
                title: "Soporte en contratación",
                desc: "Acompañamos el cierre para reducir fricción.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="scroll-reveal bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <div className="text-3xl font-black text-white/10 mb-3">
                  {step.num}
                </div>
                <h3 className="font-bold text-white mb-2 text-sm">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="scroll-reveal py-20 px-6 mx-6 mb-12 rounded-3xl"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid var(--border-light)",
        }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Necesitas talento para tu equipo?
          </h2>
          <p className="text-slate-400 mb-8">
            Cuéntanos sobre el rol y el perfil que buscas. La primera
            conversación es sin compromiso.
          </p>
          <Button
            asChild
            className="font-semibold px-8 py-3 rounded-xl hover:scale-105 transition-all"
            style={{
              background: "linear-gradient(135deg, #F5A623, #e8920f)",
              color: "white",
            }}
          >
            <Link to="/contact">Hablemos de tu necesidad</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Staffing;
