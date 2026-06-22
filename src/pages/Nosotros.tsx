import { Linkedin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import daniImg from "@/assets/team-dani.png";
import gusImg from "@/assets/team-gus.png";
import rickImg from "@/assets/team-rick.png";

const COMPANY_LINKEDIN = "https://ve.linkedin.com/company/skilleacademy";

const team = [
  {
    name: "Dani",
    role: "Maestre de operaciones y marketing",
    desc: "Psicóloga conductual y especialista en adquisición de talento.",
    img: daniImg,
    linkedin: "https://www.linkedin.com/in/daniela-medina-a250231b9/",
  },
  {
    name: "Rick",
    role: "Paladín Tech y Producto",
    desc: "Psicólogo dinámico, especialista en RR. HH. y adquisición de talento IT.",
    img: rickImg,
    linkedin: "https://www.linkedin.com/in/rickpm/",
  },
  {
    name: "Gus",
    role: "Alquimista del Growth",
    desc: "Abogado y estratega de talento para el ecosistema FinTech y Blockchain.",
    img: gusImg,
    linkedin: "https://www.linkedin.com/in/guscalder/",
  },
];

const values = [
  { letter: "S", word: "Sentido", desc: "Construimos con propósito.", color: "var(--blue-primary)" },
  { letter: "K", word: "Knowledge", desc: "Contenido útil y aplicable.", color: "var(--amber-primary)" },
  { letter: "I", word: "Impulso", desc: "Intención en avance.", color: "#C084FC" },
  { letter: "L", word: "Liderazgo", desc: "Agencia y autonomía.", color: "var(--blue-primary)" },
  { letter: "L", word: "Libertad", desc: "Carreras con más opciones.", color: "var(--amber-primary)" },
  { letter: "E", word: "Empatía", desc: "Profundidad humana.", color: "#C084FC" },
  { letter: "A", word: "Adaptabilidad", desc: "Evolución con el mercado.", color: "var(--blue-primary)" },
];

const Nosotros = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-secondary)" }}>
      <SEO
        title="Nosotros | Skillea"
        description="Colectivo de coaches, consultores y especialistas en talento. Conoce nuestra misión, visión y al equipo Skillea."
        path="/nosotros"
      />
      <Navbar />

      {/* Hero */}
      <section className="scroll-reveal pt-28 pb-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 bg-muted border border-border rounded-full px-4 py-1.5 mb-6">
              <span className="text-sm text-muted-foreground font-medium">Nosotros</span>
            </div>

            <h1 className="text-5xl font-bold text-foreground mb-6 leading-tight">
              La identidad profesional no se encuentra,{" "}
              <span className="text-[#7EC8E3]">se construye.</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Somos un colectivo de coaches, consultores y especialistas en
              talento que combina metodologías ágiles, psicología organizacional
              y data para impulsar decisiones profesionales con confianza.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted border border-border rounded-xl p-5">
                <div className="text-xs text-[#F5A623] font-semibold uppercase tracking-wider mb-2">
                  Misión
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Acompañar a personas y organizaciones a construir carreras y
                  equipos con más claridad, alineación y capacidad de
                  crecimiento.
                </p>
              </div>
              <div className="bg-muted border border-border rounded-xl p-5">
                <div className="text-xs text-[#7EC8E3] font-semibold uppercase tracking-wider mb-2">
                  Visión
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ser referencia en Latinoamérica en desarrollo profesional y
                  conexión con oportunidades reales.
                </p>
              </div>
            </div>
          </div>

          {/* Equipo */}
          <div className="scroll-reveal">
            <h2 className="text-lg font-bold text-foreground mb-2">Nuestro equipo</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Facilitadores que acompañan cada proceso con cercanía y métricas
              claras.
            </p>

            <div className="space-y-4">
              {team.map((m) => (
                <div
                  key={m.name}
                  className="bg-muted border border-border rounded-2xl p-5 flex items-center gap-4 hover:bg-muted transition-all duration-300"
                >
                  <div
                    className="w-16 h-16 rounded-full flex-shrink-0 overflow-hidden border border-border"
                    style={{ background: "#0a1a3a" }}
                  >
                    <img
                      src={m.img}
                      alt={m.name}
                      className="w-full h-full object-cover object-top"
                      style={{ imageRendering: "pixelated" }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-foreground">{m.name}</div>
                    <div className="text-xs text-[#F5A623] mb-1">{m.role}</div>
                    <div className="text-xs text-muted-foreground">{m.desc}</div>
                  </div>
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-[#7EC8E3] transition-colors"
                    aria-label={`LinkedIn de ${m.name}`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>

            <a
              href={COMPANY_LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-foreground bg-muted border border-border hover:bg-muted transition-colors"
            >
              <Linkedin className="w-4 h-4" style={{ color: "var(--blue-primary)" }} />
              Síguenos en LinkedIn — @skilleacademy
            </a>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section
        className="scroll-reveal py-20 px-6"
        style={{
          background: "var(--bg-secondary)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-muted border border-border rounded-full px-4 py-1.5 mb-4">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              Valores
            </span>
          </div>

          <h2 className="text-4xl font-bold text-foreground mb-3">Lo que nos guía</h2>
          <p className="text-muted-foreground mb-14">
            Las iniciales de nuestros valores forman{" "}
            <span className="font-black text-foreground tracking-wider">SKILLEA</span>
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-6">
            {values.map((v) => (
              <div key={v.word} className="scroll-reveal text-center">
                <div
                  className="text-5xl font-black mb-2"
                  style={{ color: v.color }}
                >
                  {v.letter}
                </div>
                <div className="text-xs font-bold text-foreground mb-1">
                  {v.word}
                </div>
                <div className="text-xs text-muted-foreground leading-tight">
                  {v.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Nosotros;
