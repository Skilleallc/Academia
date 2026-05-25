import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  ArrowLeft,
  Target,
  Zap,
  Trophy,
  Brain,
  Flame,
  Eye,
  Shield,
  Compass,
  Award,
  FileCode,
} from "lucide-react";
import { Link } from "react-router-dom";

interface SystemGuideProps {
  onSwitchToIntro?: () => void;
}

const SystemGuide = ({ onSwitchToIntro }: SystemGuideProps) => {
  return (
    <div className="space-y-0">
      {/* Hero: Documentación Técnica */}
      <section className="py-16 lg:py-20 bg-muted/40 border-b border-border relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          {onSwitchToIntro && (
            <button
              type="button"
              onClick={onSwitchToIntro}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors"
            >
              <ArrowLeft size={14} />
              Volver a La Academia
            </button>
          )}

          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1.5 rounded-full text-xs font-medium mb-4">
            <FileCode size={14} />
            Documentación Técnica
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Mecánicas del Sistema
          </h1>

          <p className="text-base md:text-lg text-muted-foreground mb-4 leading-relaxed max-w-2xl">
            Skillea usa gamificación para mantener tu motivación a lo largo del
            camino. Esta guía explica cómo funcionan las mecánicas internas:
            fases, XP, niveles y logros.
          </p>

          <div className="rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-muted-foreground max-w-2xl">
            <span className="font-medium text-foreground">Nota:</span> esta
            información es opcional. Puedes aprender y avanzar sin conocer las
            mecánicas en detalle.
          </div>
        </div>
      </section>

      {/* El Sistema de Fases */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              El Sistema de Fases
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tu camino está dividido en 4 fases progresivas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Fase 0 */}
            <Card className="border-border shadow-soft relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-muted" />
              <CardContent className="p-6 pt-8">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                  FASE 0
                </div>
                <h3 className="text-xl font-bold mb-3">El Despertar</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Quiz de arquetipo que identifica tu perfil único y te asigna
                  tu punto de partida.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• 1 nodo (Quiz)</p>
                  <p>• ~10 minutos</p>
                  <p>• Resultado: Tu arquetipo</p>
                </div>
              </CardContent>
            </Card>

            {/* Fase 1 */}
            <Card className="border-border shadow-soft relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <CardContent className="p-6 pt-8">
                <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                  FASE 1
                </div>
                <h3 className="text-xl font-bold mb-3">Foundation</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Domina los 4 paths fundamentales. Habilidades universales que
                  todo profesional global necesita.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• 4 paths × 5 nodos</p>
                  <p>• 4 BOSS nodes</p>
                  <p>• Nivel esperado: 15</p>
                </div>
              </CardContent>
            </Card>

            {/* Fase 2 */}
            <Card className="border-border shadow-soft relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
              <CardContent className="p-6 pt-8">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
                  FASE 2
                </div>
                <h3 className="text-xl font-bold mb-3">Specialization</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Elige tu clase (NAVIGATOR o ARCHITECT) y profundiza en tu
                  camino profesional único.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• 1 clase elegida</p>
                  <p>• 4 paths especializados</p>
                  <p>• Nivel esperado: 30</p>
                </div>
              </CardContent>
            </Card>

            {/* Fase 3 */}
            <Card className="border-border shadow-soft relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-secondary" />
              <CardContent className="p-6 pt-8">
                <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                  FASE 3
                </div>
                <h3 className="text-xl font-bold mb-3">Mastery</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Únete a guilds, trabaja en proyectos reales y construye tu
                  portafolio profesional global.
                </p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>• Guild system</p>
                  <p>• Proyectos reales</p>
                  <p>• Nivel esperado: 50+</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Paths de Fase 1 (Foundation) - snapshot actual */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Paths de Fase 1 (Foundation)
            </h2>
            <p className="text-muted-foreground">
              La fase inicial incluye paths fundamentales de competencias base.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-muted-foreground mb-8">
            <span className="font-medium text-foreground">Nota:</span> esta
            sección documenta los paths actuales de Fase 1. El catálogo evoluciona
            regularmente según demandas del mercado.
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: Eye,
                color: "primary",
                code: "IDENTITY",
                title: "Marca Personal",
                desc: "Construye tu identidad profesional digital y posicionamiento online.",
                tags: ["LinkedIn", "Branding", "Storytelling", "Portfolio"],
              },
              {
                icon: Shield,
                color: "accent",
                code: "VANGUARD",
                title: "Comunicación Global",
                desc: "Comunicación profesional en inglés para entornos multiculturales.",
                tags: ["Business English", "Emails", "Presentations", "Meetings"],
              },
              {
                icon: Compass,
                color: "secondary",
                code: "GHOST",
                title: "Entrega y Ejecución",
                desc: "Metodologías ágiles y entrega consistente de resultados.",
                tags: ["Agile", "PM", "No-Code", "QA"],
              },
              {
                icon: Brain,
                color: "primary",
                code: "ORACLE",
                title: "Estrategia de Mercado",
                desc: "Visión estratégica, análisis de datos y toma de decisiones.",
                tags: ["Research", "Data", "Strategy", "BI"],
              },
            ].map(({ icon: Icon, color, code, title, desc, tags }) => (
              <Card key={code} className="border-border shadow-soft">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className={
                        color === "primary"
                          ? "bg-primary/10 rounded-lg w-10 h-10 flex items-center justify-center shrink-0"
                          : color === "accent"
                          ? "bg-accent/10 rounded-lg w-10 h-10 flex items-center justify-center shrink-0"
                          : "bg-secondary/10 rounded-lg w-10 h-10 flex items-center justify-center shrink-0"
                      }
                    >
                      <Icon
                        size={18}
                        className={
                          color === "primary"
                            ? "text-primary"
                            : color === "accent"
                            ? "text-accent"
                            : "text-secondary"
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={
                          color === "primary"
                            ? "text-[10px] font-semibold text-primary uppercase tracking-wider"
                            : color === "accent"
                            ? "text-[10px] font-semibold text-accent uppercase tracking-wider"
                            : "text-[10px] font-semibold text-secondary uppercase tracking-wider"
                        }
                      >
                        {code}
                      </div>
                      <h3 className="text-base font-bold leading-tight">
                        {title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="bg-muted text-muted-foreground text-[11px] px-2 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-xs text-muted-foreground text-center mt-6 italic">
            Esta es la estructura actual. Explora el mapa completo para ver
            todos los módulos.
          </p>
        </div>
      </section>

      {/* Sistema de Progresión */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Sistema de Progresión
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Mecánicas de gamificación que registran y recompensan tu avance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Nodos y XP */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 rounded-lg w-10 h-10 flex items-center justify-center">
                    <Zap size={20} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">Nodos y XP</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Cada nodo completado te otorga experiencia (XP). Acumula XP
                  para subir de nivel y desbloquear nuevo contenido.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Nodo Regular</span>
                    <span className="font-semibold">50-90 XP</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Side Quest</span>
                    <span className="font-semibold">75-130 XP</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Challenge</span>
                    <span className="font-semibold">100-180 XP</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">BOSS Node</span>
                    <span className="font-semibold text-primary">200-350 XP</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Niveles y Skill Points */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-accent/10 rounded-lg w-10 h-10 flex items-center justify-center">
                    <Trophy size={20} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-bold">
                    Niveles y Skill Points
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Cada nivel ganado te otorga Skill Points para invertir en tu
                  árbol. Más alto tu nivel, más contenido avanzado desbloqueas.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Nivel 1-4</span>
                    <span className="font-semibold">1 SP por nivel</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Nivel 5-9</span>
                    <span className="font-semibold">2 SP por nivel</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Nivel 10-14</span>
                    <span className="font-semibold">3 SP por nivel</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Nivel 15+</span>
                    <span className="font-semibold text-accent">4 SP por nivel</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* BOSS Nodes y Traits */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-secondary/10 rounded-lg w-10 h-10 flex items-center justify-center">
                    <Flame size={20} className="text-secondary" />
                  </div>
                  <h3 className="text-lg font-bold">BOSS Nodes y Traits</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  Al final de cada path hay un BOSS node: un desafío mayor que
                  pone a prueba todo lo aprendido. Derrotarlo otorga un Trait
                  permanente.
                </p>
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                    Ejemplo de Trait:
                  </p>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🎯</span>
                    <div>
                      <p className="font-bold text-sm">
                        Arquitecto de Identidad
                      </p>
                      <p className="text-xs text-muted-foreground">
                        +15% XP en todos los nodos de IDENTITY
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Streaks y Bonificaciones */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 rounded-lg w-10 h-10 flex items-center justify-center">
                    <Award size={20} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">Streaks y Bonificaciones</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  La consistencia es clave. Mantén una racha de días
                  consecutivos completando nodos para ganar multiplicadores de
                  XP.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      3 días consecutivos
                    </span>
                    <span className="font-semibold text-primary">+10% XP</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      7 días consecutivos
                    </span>
                    <span className="font-semibold text-primary">+20% XP</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      14 días consecutivos
                    </span>
                    <span className="font-semibold text-accent">+30% XP</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      30+ días consecutivos
                    </span>
                    <span className="font-semibold text-accent">+50% XP</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para Comenzar?
          </h2>
          <p className="text-secondary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
            Ahora que entiendes cómo funciona, es momento de descubrir tu
            arquetipo y empezar tu camino.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-lg bg-primary text-primary-foreground shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
            >
              <Link to="/diagnostic">
                Hacer Quiz de Arquetipo
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-2 border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 transition-all duration-300 hover:scale-105"
            >
              <Link to="/study-catalog">Ver mi Mapa</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SystemGuide;
