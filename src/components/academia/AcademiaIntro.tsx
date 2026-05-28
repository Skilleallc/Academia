import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  BookOpen,
  Users,
  Trophy,
  Target,
  Zap,
  Globe,
  Award,
  Briefcase,
  TrendingUp,
  FileText,
  Network,
  Sparkles,
  Map,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";

interface AcademiaIntroProps {
  onSwitchToGuide?: () => void;
}

const AcademiaIntro = ({ onSwitchToGuide }: AcademiaIntroProps) => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="py-20 lg:py-28 gradient-bg-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Award size={16} />
            Academia Profesional Skillea
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text leading-tight">
            Transforma tu Carrera Profesional
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Plataforma de desarrollo profesional diseñada para latinoamericanos
            que buscan competir en el mercado global. Aprende con un sistema
            estructurado que se adapta a tu ritmo.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
            >
              <Link to="/diagnostic">
                Descubrir mi Perfil
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg border-2 border-primary text-primary hover:bg-primary/5 transition-all duration-300 hover:scale-105"
            >
              <Link to="/study-catalog">
                Explorar Contenido
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                50+
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Habilidades Prácticas
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                100+
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Ejercicios Aplicados
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                15+
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Proyectos de Portfolio
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                100%
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Orientado a Resultados
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Skillea is Different */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Por qué Skillea es Diferente?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Aprendizaje estructurado con seguimiento de progreso integrado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border shadow-soft hover:shadow-medium transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-xl w-14 h-14 flex items-center justify-center mb-6">
                  <Trophy size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Sistema de Seguimiento
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Cada habilidad completada se registra en tu perfil. Avanza
                  paso a paso, desbloquea contenido nuevo y construye tu
                  portafolio mientras aprendes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="bg-accent/10 rounded-xl w-14 h-14 flex items-center justify-center mb-6">
                  <Target size={28} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Personalizado a tu Perfil
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Comienza con una evaluación de perfil. El contenido se adapta
                  a tus objetivos, experiencia previa y áreas de interés
                  profesional.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="bg-secondary/10 rounded-xl w-14 h-14 flex items-center justify-center mb-6">
                  <Zap size={28} className="text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Aprendizaje Práctico
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Proyectos prácticos que replican desafíos reales. Construye
                  entregables concretos que puedes mostrar a empleadores.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Nuestro Enfoque de Aprendizaje */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nuestro Enfoque de Aprendizaje
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              4 pilares que hacen funcionar el método Skillea
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pilar 1 */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <BookOpen size={24} className="text-primary" />
                </div>
                <h4 className="text-lg font-bold mb-2">
                  Aprendizaje Estructurado
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Curriculum diseñado como un sistema de módulos progresivos.
                  Cada módulo tiene objetivos claros, métricas de éxito y
                  criterios de completación.
                </p>
              </CardContent>
            </Card>

            {/* Pilar 2 */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="bg-accent/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Globe size={24} className="text-accent" />
                </div>
                <h4 className="text-lg font-bold mb-2">Aplicación Práctica</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Proyectos y ejercicios que replican desafíos reales de la
                  industria. Aprendes haciendo, no solo leyendo o viendo videos.
                </p>
              </CardContent>
            </Card>

            {/* Pilar 3 */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="bg-secondary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Zap size={24} className="text-secondary" />
                </div>
                <h4 className="text-lg font-bold mb-2">
                  Seguimiento de Progreso
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Registra cada logro, desbloquea módulos avanzados y visualiza
                  tu desarrollo. Un sistema que celebra cada paso completado.
                </p>
              </CardContent>
            </Card>

            {/* Pilar 4 */}
            <Card className="border-border shadow-soft">
              <CardContent className="p-6">
                <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Users size={24} className="text-primary" />
                </div>
                <h4 className="text-lg font-bold mb-2">Comunidad Global</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Conéctate con otros profesionales de LATAM. Guilds,
                  colaboración en proyectos, y networking integrado en la
                  plataforma.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onSwitchToGuide}
              className="text-sm text-muted-foreground hover:text-primary underline underline-offset-4 transition-colors"
            >
              ¿Quieres saber cómo funcionan las fases y niveles? Ver guía técnica →
            </button>
          </div>
        </div>
      </section>

      {/* Qué Vas a Lograr */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Qué Vas a Lograr
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Habilidades concretas que aumentan tu empleabilidad en el mercado global
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Marca Personal Efectiva</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Posicionamiento profesional en LinkedIn y presencia digital que atraiga oportunidades.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-accent/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold mb-2">Comunicación en Inglés</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Fluidez profesional para emails, presentaciones y reuniones internacionales.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-secondary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Gestión de Proyectos</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Metodologías ágiles y herramientas para entregar resultados consistentes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Análisis de Datos</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Toma de decisiones basada en evidencia y comprensión de métricas clave.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-accent/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold mb-2">Portfolio Profesional</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Proyectos documentados que demuestran tu expertise a empleadores.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-secondary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Network className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold mb-2">Networking Estratégico</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Construye y mantén relaciones profesionales que impulsen tu carrera.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link to="/study-catalog">
                Ver Contenido Completo
              </Link>
            </Button>
          </div>

          {/* Callout: Gamificación → Tab 2 */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-5">
              <div className="bg-primary/10 rounded-xl w-12 h-12 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-1">
                  ¿Te gusta la gamificación?
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Skillea usa XP, niveles y logros para mantener tu motivación.
                  Conoce las mecánicas detrás del sistema.
                </p>
              </div>
              <Button
                type="button"
                onClick={onSwitchToGuide}
                className="shrink-0"
              >
                Ver Mecánicas del Sistema
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Personaliza tu Camino */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Personaliza tu Camino
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              A medida que avanzas, puedes enfocarte en desarrollo generalista o
              especialización técnica según tus objetivos profesionales.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border shadow-soft text-left">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">Perfil Generalista</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Para roles que requieren visión amplia: product management,
                    consultoría, liderazgo de equipos.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border shadow-soft text-left">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">Perfil Especialista</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Para roles que requieren expertise profundo: ingeniería,
                    ciencia de datos, arquitectura técnica.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para Impulsar tu Carrera?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
            Comienza con una evaluación de perfil y descubre tu ruta
            personalizada hacia el éxito profesional global.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="px-8 py-6 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
            >
              <Link to="/diagnostic">
                Comenzar Evaluación
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-300 hover:scale-105"
            >
              <Link to="/study-catalog">Explorar Contenido</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AcademiaIntro;
