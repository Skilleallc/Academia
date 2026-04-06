
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BarChart3, Radar, Lock, DollarSign, Crown, Cpu, Brain } from "lucide-react";
import PersonalInfoForm from "@/components/profile/PersonalInfoForm";
import PasswordChangeForm from "@/components/profile/PasswordChangeForm";
import ProgressPipeline from "@/components/profile/ProgressPipeline";
import SkillsRadarChart from "@/components/profile/SkillsRadarChart";
import { Button } from "@/components/ui/button";
import { Navigate } from "react-router-dom";
import TechnicalCapitalQuiz from "@/components/profile/TechnicalCapitalQuiz";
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
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 gradient-bg-hero py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Mi Perfil</h1>
            <p className="text-slate-600">Gestiona tu información personal y visualiza tu progreso profesional</p>
          </div>

          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList className="grid w-full grid-cols-7 bg-white/80 backdrop-blur-sm shadow-soft rounded-xl">
              <TabsTrigger value="personal" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <User className="h-4 w-4" />
                Datos Personales
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <Lock className="h-4 w-4" />
                Seguridad
              </TabsTrigger>
              <TabsTrigger value="progress" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <BarChart3 className="h-4 w-4" />
                Mi Progreso
              </TabsTrigger>
              <TabsTrigger value="skills" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <Radar className="h-4 w-4" />
                Fortalezas
              </TabsTrigger>
              <TabsTrigger value="tc-quiz" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <Cpu className="h-4 w-4" />
                Capital Técnico
              </TabsTrigger>
              <TabsTrigger value="report" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <Brain className="h-4 w-4" />
                Reporte
              </TabsTrigger>
              <TabsTrigger value="plans" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
                <DollarSign className="h-4 w-4" />
                Planes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-6">
              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Información Personal
                  </CardTitle>
                  <CardDescription>
                    Actualiza tu información personal y datos de contacto
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PersonalInfoForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Cambiar Contraseña
                  </CardTitle>
                  <CardDescription>
                    Actualiza tu contraseña para mantener tu cuenta segura
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <PasswordChangeForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Mi Progreso
                  </CardTitle>
                  <CardDescription>
                    Visualiza tu avance en cursos y lecciones completadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ProgressPipeline />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6">
              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radar className="h-5 w-5 text-primary" />
                    Evaluación de Habilidades
                  </CardTitle>
                  <CardDescription>
                    Analiza tus fortalezas y áreas de mejora con nuestro diagrama de radar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <SkillsRadarChart />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tc-quiz" className="space-y-6">
              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5 text-primary" />
                    Quiz de Capital Técnico
                  </CardTitle>
                  <CardDescription>
                    Evalúa tus fundamentos técnicos y dominio de herramientas. No bloquea tu progresión.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <TechnicalCapitalQuiz />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="report" className="space-y-6">
              <BehavioralReport />
            </TabsContent>

            <TabsContent value="plans" className="space-y-6">
              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    Planes y Costos
                  </CardTitle>
                  <CardDescription>
                    Explora los planes disponibles y elige el que mejor se adapte a tus objetivos.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-3">
                  {plans.map((plan) => (
                    <Card key={plan.name} className="shadow-soft border border-slate-100">
                      <CardHeader>
                        <CardTitle className="text-xl">{plan.name}</CardTitle>
                        <p className="text-3xl font-bold text-primary">
                          {plan.price}
                          <span className="text-base font-medium text-slate-500">/{plan.cadence}</span>
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-slate-600">{plan.description}</p>
                        <ul className="space-y-2 text-sm text-slate-600">
                          {plan.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <span className="mt-1 h-2 w-2 rounded-full bg-primary/70" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <Button variant="outline" className="w-full">
                          Seleccionar plan
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-medium border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-primary" />
                    Manejar Suscripción
                  </CardTitle>
                  <CardDescription>
                    Revisa tu plan actual, fechas de corte y acciones disponibles.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border border-slate-200 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-500">Plan actual</p>
                        <p className="text-lg font-semibold text-slate-800">Pro</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Fecha de corte</p>
                        <p className="text-lg font-semibold text-slate-800">15 de marzo, 2025</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Próximo cobro</p>
                        <p className="text-lg font-semibold text-slate-800">$49</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button>Mejorar plan</Button>
                      <Button variant="outline">Ver historial</Button>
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
