import React from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BarChart3, Radar, Lock, DollarSign, Crown, Brain } from "lucide-react";
import PersonalInfoForm from "@/components/profile/PersonalInfoForm";
import PasswordChangeForm from "@/components/profile/PasswordChangeForm";
import ProgressPipeline from "@/components/profile/ProgressPipeline";
import SkillsRadarChart from "@/components/profile/SkillsRadarChart";
import { Button } from "@/components/ui/button";
import { Navigate } from "react-router-dom";
import BehavioralReport from "@/components/profile/BehavioralReport";

const Profile = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const plans = [
    {
      name: "Starter",
      price: "$19",
      cadence: "mensual",
      description: "Empieza con recursos esenciales y sesiones grupales.",
      features: ["Acceso a cursos introductorios", "1 sesión grupal/mes", "Soporte por correo"]
    },
    {
      name: "Pro",
      price: "$49",
      cadence: "mensual",
      description: "Para avanzar con acompañamiento personalizado.",
      features: ["Rutas completas de Academia", "2 sesiones 1:1/mes", "Feedback de CV"]
    },
    {
      name: "Executive",
      price: "$99",
      cadence: "mensual",
      description: "Mentoría estratégica y coaching dedicado.",
      features: ["Coaching semanal", "Mentoría estratégica", "Acceso prioritario a eventos"]
    }
  ];

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const cardStyle = {
    background: "var(--bg-primary)",
    border: "1px solid var(--border-light)",
    color: "var(--text-primary)",
    boxShadow: "var(--shadow-sm)",
  } as React.CSSProperties;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-secondary)" }}>
      <Navbar />

      <div className="flex-1 py-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
              Mi Perfil
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Gestiona tu información personal y visualiza tu progreso profesional
            </p>
          </div>

          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList
              className="grid w-full grid-cols-6 rounded-xl p-1 h-auto"
              style={{
                background: "var(--bg-primary)",
                border: "1px solid var(--border-light)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {[
                { v: "personal", icon: User, label: "Datos Personales" },
                { v: "security", icon: Lock, label: "Seguridad" },
                { v: "progress", icon: BarChart3, label: "Mi Progreso" },
                { v: "skills", icon: Radar, label: "Fortalezas" },
                { v: "report", icon: Brain, label: "Reporte" },
                { v: "plans", icon: DollarSign, label: "Planes" },
              ].map(({ v, icon: Icon, label }) => (
                <TabsTrigger
                  key={v}
                  value={v}
                  className="flex items-center gap-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </TabsTrigger>
              ))}
            </TabsList>


            <TabsContent value="personal" className="space-y-6">
              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <User className="h-5 w-5" style={{ color: "var(--blue-primary)" }} />
                    Información Personal
                  </CardTitle>
                  <CardDescription style={{ color: "var(--text-tertiary)" }}>
                    Actualiza tu información personal y datos de contacto
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PersonalInfoForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Lock className="h-5 w-5" style={{ color: "var(--blue-primary)" }} />
                    Cambiar Contraseña
                  </CardTitle>
                  <CardDescription style={{ color: "var(--text-tertiary)" }}>
                    Actualiza tu contraseña para mantener tu cuenta segura
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PasswordChangeForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <BarChart3 className="h-5 w-5" style={{ color: "var(--blue-primary)" }} />
                    Mi Progreso
                  </CardTitle>
                  <CardDescription style={{ color: "var(--text-tertiary)" }}>
                    Visualiza tu avance en cursos y lecciones completadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ProgressPipeline />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Radar className="h-5 w-5" style={{ color: "var(--blue-primary)" }} />
                    Evaluación de Habilidades
                  </CardTitle>
                  <CardDescription style={{ color: "var(--text-tertiary)" }}>
                    Analiza tus fortalezas y áreas de mejora con nuestro diagrama de radar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SkillsRadarChart />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="report" className="space-y-6">
              <BehavioralReport />
            </TabsContent>

            <TabsContent value="plans" className="space-y-6">
              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <DollarSign className="h-5 w-5" style={{ color: "var(--blue-primary)" }} />
                    Planes y Costos
                  </CardTitle>
                  <CardDescription style={{ color: "var(--text-tertiary)" }}>
                    Explora los planes disponibles y elige el que mejor se adapte a tus objetivos.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-3">
                  {plans.map((plan) => (
                    <Card key={plan.name} style={cardStyle}>
                      <CardHeader>
                        <CardTitle className="text-xl text-foreground">{plan.name}</CardTitle>
                        <p className="text-3xl font-bold" style={{ color: "var(--amber-primary)" }}>
                          {plan.price}
                          <span className="text-base font-medium" style={{ color: "var(--text-tertiary)" }}>
                            /{plan.cadence}
                          </span>
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p style={{ color: "var(--text-tertiary)" }}>{plan.description}</p>
                        <ul className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <span
                                className="mt-1 h-2 w-2 rounded-full"
                                style={{ background: "var(--blue-primary)" }}
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button
                          variant="outline"
                          className="w-full border-border text-foreground hover:bg-muted bg-transparent"
                        >
                          Seleccionar plan
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Crown className="h-5 w-5" style={{ color: "var(--amber-primary)" }} />
                    Manejar Suscripción
                  </CardTitle>
                  <CardDescription style={{ color: "var(--text-tertiary)" }}>
                    Revisa tu plan actual, fechas de corte y acciones disponibles.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div
                    className="rounded-lg p-4 space-y-3"
                    style={{
                      background: "var(--bg-secondary)",
                      border: "1px solid var(--border-light)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>Plan actual</p>
                        <p className="text-lg font-semibold text-foreground">Pro</p>
                      </div>
                      <div>
                        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>Fecha de corte</p>
                        <p className="text-lg font-semibold text-foreground">15 de marzo, 2025</p>
                      </div>
                      <div>
                        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>Próximo cobro</p>
                        <p className="text-lg font-semibold text-foreground">$49</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button
                        className="text-foreground border-0"
                        style={{ background: "var(--amber-primary)" }}
                      >
                        Mejorar plan
                      </Button>
                      <Button
                        variant="outline"
                        className="border-border text-foreground hover:bg-muted bg-transparent"
                      >
                        Ver historial
                      </Button>
                      <Button variant="destructive">Cancelar suscripción</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
