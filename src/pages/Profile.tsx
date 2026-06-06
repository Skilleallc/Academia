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
    return <div className="min-h-screen flex items-center justify-center" style={{ background: "#070b14", color: "#94a3b8" }}>Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const cardStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "#e2e8f0",
  } as React.CSSProperties;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#070b14" }}>
      <Navbar />

      <div
        className="flex-1 py-10"
        style={{
          background:
            "linear-gradient(180deg, #0d1117 0%, #070b14 100%)",
        }}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "#ffffff" }}>
              Mi Perfil
            </h1>
            <p style={{ color: "#94a3b8" }}>
              Gestiona tu información personal y visualiza tu progreso profesional
            </p>
          </div>

          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList
              className="grid w-full grid-cols-6 rounded-xl p-1 h-auto"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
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
                  className="flex items-center gap-2 text-slate-400 data-[state=active]:text-white data-[state=active]:shadow-none rounded-lg"
                  style={{
                    background: "transparent",
                  }}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="personal" className="space-y-6">
              <Card style={cardStyle}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <User className="h-5 w-5" style={{ color: "#7EC8E3" }} />
                    Información Personal
                  </CardTitle>
                  <CardDescription style={{ color: "#94a3b8" }}>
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
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Lock className="h-5 w-5" style={{ color: "#7EC8E3" }} />
                    Cambiar Contraseña
                  </CardTitle>
                  <CardDescription style={{ color: "#94a3b8" }}>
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
                  <CardTitle className="flex items-center gap-2 text-white">
                    <BarChart3 className="h-5 w-5" style={{ color: "#7EC8E3" }} />
                    Mi Progreso
                  </CardTitle>
                  <CardDescription style={{ color: "#94a3b8" }}>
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
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Radar className="h-5 w-5" style={{ color: "#7EC8E3" }} />
                    Evaluación de Habilidades
                  </CardTitle>
                  <CardDescription style={{ color: "#94a3b8" }}>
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
                  <CardTitle className="flex items-center gap-2 text-white">
                    <DollarSign className="h-5 w-5" style={{ color: "#7EC8E3" }} />
                    Planes y Costos
                  </CardTitle>
                  <CardDescription style={{ color: "#94a3b8" }}>
                    Explora los planes disponibles y elige el que mejor se adapte a tus objetivos.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-3">
                  {plans.map((plan) => (
                    <Card key={plan.name} style={cardStyle}>
                      <CardHeader>
                        <CardTitle className="text-xl text-white">{plan.name}</CardTitle>
                        <p className="text-3xl font-bold" style={{ color: "#F5A623" }}>
                          {plan.price}
                          <span className="text-base font-medium" style={{ color: "#94a3b8" }}>
                            /{plan.cadence}
                          </span>
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p style={{ color: "#94a3b8" }}>{plan.description}</p>
                        <ul className="space-y-2 text-sm" style={{ color: "#cbd5e1" }}>
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <span
                                className="mt-1 h-2 w-2 rounded-full"
                                style={{ background: "#7EC8E3" }}
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button
                          variant="outline"
                          className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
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
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Crown className="h-5 w-5" style={{ color: "#F5A623" }} />
                    Manejar Suscripción
                  </CardTitle>
                  <CardDescription style={{ color: "#94a3b8" }}>
                    Revisa tu plan actual, fechas de corte y acciones disponibles.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div
                    className="rounded-lg p-4 space-y-3"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm" style={{ color: "#94a3b8" }}>Plan actual</p>
                        <p className="text-lg font-semibold text-white">Pro</p>
                      </div>
                      <div>
                        <p className="text-sm" style={{ color: "#94a3b8" }}>Fecha de corte</p>
                        <p className="text-lg font-semibold text-white">15 de marzo, 2025</p>
                      </div>
                      <div>
                        <p className="text-sm" style={{ color: "#94a3b8" }}>Próximo cobro</p>
                        <p className="text-lg font-semibold text-white">$49</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button
                        className="text-white border-0"
                        style={{ background: "linear-gradient(90deg, #F5A623 0%, #e8920f 100%)" }}
                      >
                        Mejorar plan
                      </Button>
                      <Button
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/10 bg-transparent"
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
