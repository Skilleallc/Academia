
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BarChart3, Radar, Lock } from "lucide-react";
import PersonalInfoForm from "@/components/profile/PersonalInfoForm";
import PasswordChangeForm from "@/components/profile/PasswordChangeForm";
import ProgressPipeline from "@/components/profile/ProgressPipeline";
import SkillsRadarChart from "@/components/profile/SkillsRadarChart";
import { Navigate } from "react-router-dom";

const Profile = () => {
  const { isAuthenticated, isLoading } = useAuth();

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
            <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm shadow-soft rounded-xl">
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
                    Pipeline de Progreso
                  </CardTitle>
                  <CardDescription>
                    Visualiza tu avance en diferentes áreas a lo largo del tiempo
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
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
