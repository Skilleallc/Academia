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
  CheckCircle,
  Compass,
  Shield,
  Eye,
  Brain,
} from "lucide-react";
import { Link } from "react-router-dom";

const AcademiaIntro = () => {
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
            Transforma tu Potencial
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            La primera plataforma gamificada de desarrollo profesional para
            profesionales latinoamericanos. Aprende las habilidades que el
            mercado global demanda, con un sistema que te mantiene motivado cada
            día.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
            >
              <Link to="/diagnostic">
                Descubrir mi Arquetipo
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
                Ver mi Mapa de Habilidades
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
                4
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Paths Fundamentales
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                2
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Clases de Especialización
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                50+
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                Skill Nodes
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
              No somos otro curso online. Somos una experiencia de aprendizaje
              gamificada.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border shadow-soft hover:shadow-medium transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-xl w-14 h-14 flex items-center justify-center mb-6">
                  <Trophy size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Sistema de Progresión Real
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Cada habilidad completada te da XP. Subes de nivel, desbloqueas
                  contenido nuevo, y ganas traits permanentes al vencer BOSS
                  nodes. Como un RPG, pero de tu carrera.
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
                  Comienza con un quiz de arquetipo. Tu camino se adapta a tus
                  fortalezas, intereses y objetivos profesionales. No todos
                  aprenden igual.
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
                  Cada nodo es un ejercicio aplicado. No solo teoría: construyes
                  proyectos reales, resuelves casos de estudio, y produces
                  entregables que van a tu portafolio.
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
                  Curriculum diseñado como un árbol de habilidades. Cada nodo es
                  una habilidad específica con objetivos claros, métricas de
                  éxito, y criterios de completación.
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
                  Sistema de Progresión
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Gana XP, sube de nivel, desbloquea traits. Mecánicas de juego
                  que mantienen tu motivación alta y celebran cada pequeño
                  logro.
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
        </div>
      </section>

      {/* Los 4 Paths - Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Los 4 Paths Fundamentales
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Habilidades esenciales que todo profesional global necesita dominar
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* IDENTITY */}
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 rounded-xl w-14 h-14 flex items-center justify-center">
                    <Eye size={28} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary uppercase tracking-wider">
                      IDENTITY
                    </div>
                    <h3 className="text-xl font-bold">Marca Personal</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Construye tu identidad profesional digital. LinkedIn
                  optimization, portfolio building, storytelling y
                  posicionamiento como experto en tu campo.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Personal Branding
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Storytelling
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Portfolio
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* VANGUARD */}
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-accent/10 rounded-xl w-14 h-14 flex items-center justify-center">
                    <Shield size={28} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-accent uppercase tracking-wider">
                      VANGUARD
                    </div>
                    <h3 className="text-xl font-bold">Comunicación Global</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Domina la comunicación profesional en inglés. Business English,
                  email writing, presentations y meeting facilitation para
                  equipos multiculturales.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Business English
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Presentations
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Meetings
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* GHOST */}
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-secondary/10 rounded-xl w-14 h-14 flex items-center justify-center">
                    <Compass size={28} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-secondary uppercase tracking-wider">
                      GHOST
                    </div>
                    <h3 className="text-xl font-bold">Entrega y Ejecución</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Conviértete en un ejecutor impecable. Agile/Scrum, project
                  management, no-code tools y quality assurance para entregar
                  resultados consistentes.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Agile/Scrum
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    PM Tools
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    No-Code
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* ORACLE */}
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 rounded-xl w-14 h-14 flex items-center justify-center">
                    <Brain size={28} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary uppercase tracking-wider">
                      ORACLE
                    </div>
                    <h3 className="text-xl font-bold">Estrategia de Mercado</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Desarrolla visión estratégica. Market research, data analysis,
                  strategic thinking y business intelligence para decisiones de
                  alto impacto.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Market Research
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Data Analysis
                  </span>
                  <span className="bg-muted text-muted-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Strategy
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center bg-muted/50 rounded-2xl p-8">
            <p className="text-muted-foreground mb-4">
              ¿Quieres entender cómo funciona el sistema completo?
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Explora la guía del sistema para conocer cada mecánica en detalle.
            </p>
          </div>
        </div>
      </section>

      {/* Fase 2: Las Clases */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Fase 2: Elige tu Especialización
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Al llegar a nivel 15, desbloqueas acceso a las clases
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* NAVIGATOR */}
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 rounded-xl w-14 h-14 flex items-center justify-center">
                    <Compass size={28} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary uppercase tracking-wider">
                      NAVIGATOR
                    </div>
                    <h3 className="text-xl font-bold">Generalista Estratégico</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Versátil y adaptable. Domina múltiples dominios y conecta
                  ideas entre disciplinas. Ideal para roles de gestión,
                  consultoría y liderazgo.
                </p>
                <div>
                  <p className="text-sm font-semibold mb-2">Roles típicos:</p>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      Product Manager
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      Consultant
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      Business Analyst
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-primary shrink-0" />
                      Team Lead
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* ARCHITECT */}
            <Card className="border-border shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-secondary/10 rounded-xl w-14 h-14 flex items-center justify-center">
                    <Brain size={28} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-secondary uppercase tracking-wider">
                      ARCHITECT
                    </div>
                    <h3 className="text-xl font-bold">Especialista Técnico</h3>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Profundidad técnica. Construye expertise vertical en dominios
                  específicos. Ideal para roles de ingeniería y
                  especialización profunda.
                </p>
                <div>
                  <p className="text-sm font-semibold mb-2">Roles típicos:</p>
                  <ul className="space-y-1">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-secondary shrink-0" />
                      Software Engineer
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-secondary shrink-0" />
                      Data Scientist
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-secondary shrink-0" />
                      DevOps Engineer
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle size={14} className="text-secondary shrink-0" />
                      Tech Architect
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para Transformar tu Carrera?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
            Comienza con el quiz de arquetipo y descubre tu camino
            personalizado hacia el éxito profesional global.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="px-8 py-6 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
            >
              <Link to="/diagnostic">
                Comenzar Quiz
                <ArrowRight size={18} className="ml-2" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-all duration-300 hover:scale-105"
            >
              <Link to="/study-catalog">Ver mi Mapa</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AcademiaIntro;
