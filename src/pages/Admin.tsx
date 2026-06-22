
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

import AdminTabs, { 
  DashboardTabContent, 
  CoachingTabContent,
  TrainingTabContent,
  AcademiaTabContent,
  VideosTabContent,
  PricingTabContent,
  AccountTabContent
} from "@/components/admin/AdminTabs";
import AdminVideoManager from "@/components/admin/AdminVideoManager";
import DashboardStats from "@/components/admin/DashboardStats";
import { TabContentCard } from "@/components/admin/TabContent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell
} from "@/components/ui/table";

const Admin = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  
  const [stats] = useState({
    coaching: {
      views: 1245,
      applications: 89,
      conversions: 32,
      lastMonth: {
        views: 980,
        applications: 72,
        conversions: 28
      }
    },
    training: {
      views: 876,
      applications: 54,
      conversions: 21,
      lastMonth: {
        views: 790,
        applications: 48,
        conversions: 19
      }
    },
    academy: {
      views: 1578,
      applications: 112,
      conversions: 48,
      lastMonth: {
        views: 1320,
        applications: 96,
        conversions: 42
      }
    }
  });

  const pricingPlans = [
    {
      name: "Starter",
      price: "$19",
      cadence: "mensual",
      description: "Ideal para comenzar con coaching y recursos base.",
      features: ["Acceso a cursos introductorios", "1 sesión grupal/mes", "Soporte por correo"]
    },
    {
      name: "Pro",
      price: "$49",
      cadence: "mensual",
      description: "Para profesionales que buscan avanzar rápido.",
      features: ["Todas las rutas de Academia", "2 sesiones 1:1/mes", "Feedback de CV"]
    },
    {
      name: "Executive",
      price: "$99",
      cadence: "mensual",
      description: "Experiencia premium con acompañamiento dedicado.",
      features: ["Coaching semanal", "Mentoría estratégica", "Acceso prioritario a eventos"]
    }
  ];

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!isAdmin()) {
    return <Navigate to="/" replace />;
  }

  return (
    <AdminTabs>
      <DashboardTabContent>
        <DashboardStats stats={stats} />
      </DashboardTabContent>
      
      <CoachingTabContent>
        <TabContentCard title="Gestionar Servicios de Coaching">
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Título del programa</Label>
                <Input placeholder="Ej: Coaching para transición de carrera" />
              </div>
              
              <div className="space-y-2">
                <Label>Descripción</Label>
                <Textarea placeholder="Descripción detallada del programa..." className="min-h-[120px]" />
              </div>
              
              <div className="space-y-2">
                <Label>Resultados esperados</Label>
                <Textarea placeholder="Metas, entregables y enfoque..." className="min-h-[120px]" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Modalidad</Label>
                  <Input placeholder="Ej: Virtual, Presencial, Híbrido" />
                </div>
                <div className="space-y-2">
                  <Label>Duración</Label>
                  <Input placeholder="Ej: 6 semanas" />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button>Publicar Programa</Button>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">Programas Activos</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Programa</TableHead>
                    <TableHead>Modalidad</TableHead>
                    <TableHead>Sesiones</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Coaching Ejecutivo</TableCell>
                    <TableCell>Virtual</TableCell>
                    <TableCell>12</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Activa
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Editar</Button>
                        <Button size="sm" variant="outline" className="text-red-500">Pausar</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </TabContentCard>
      </CoachingTabContent>
      
      <TrainingTabContent>
        <TabContentCard title="Gestionar Servicios de Formación">
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Título del Curso</Label>
                <Input placeholder="Ej: Preparación para Entrevistas Técnicas" />
              </div>
              
              <div className="space-y-2">
                <Label>Descripción</Label>
                <Textarea placeholder="Descripción detallada del curso..." className="min-h-[120px]" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Duración</Label>
                  <Input placeholder="Ej: 4 semanas" />
                </div>
                <div className="space-y-2">
                  <Label>Precio</Label>
                  <Input placeholder="Ej: $299" />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button>Publicar Curso</Button>
              </div>
            </div>
          </div>
        </TabContentCard>
      </TrainingTabContent>
      
      <AcademiaTabContent>
        <TabContentCard title="Gestionar Material Audiovisual">
          <AdminVideoManager />
        </TabContentCard>
      </AcademiaTabContent>
      
      <VideosTabContent>
        <AdminVideoManager />
      </VideosTabContent>

      <PricingTabContent>
        <TabContentCard title="Planes y Costos">
          <div className="grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card key={plan.name} className="shadow-soft border border-slate-100">
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <p className="text-3xl font-bold text-primary">
                    {plan.price}
                    <span className="text-base font-medium text-muted-foreground">/{plan.cadence}</span>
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
                  <Button variant="outline" className="w-full">Editar plan</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabContentCard>
      </PricingTabContent>
      
      <AccountTabContent>
        <TabContentCard title="Configuración de Cuenta">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Nombre Completo</Label>
              <Input defaultValue="Administrador Demo" />
            </div>
            
            <div className="space-y-2">
              <Label>Correo Electrónico</Label>
              <Input defaultValue="admin@ejemplo.com" />
            </div>
            
            <div className="space-y-2">
              <Label>Cambiar Contraseña</Label>
              <Input type="password" placeholder="Nueva contraseña" />
            </div>
            
            <div className="space-y-2">
              <Label>Confirmar Contraseña</Label>
              <Input type="password" placeholder="Confirmar contraseña" />
            </div>
            
            <div className="space-y-2">
              <Label>Rol</Label>
              <Input defaultValue="Administrador" disabled />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Idioma</Label>
                <Select defaultValue="es">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un idioma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="pt">Português</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Zona Horaria</Label>
                <Select defaultValue="america-caracas">
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una zona horaria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="america-caracas">América/Caracas</SelectItem>
                    <SelectItem value="america-bogota">América/Bogotá</SelectItem>
                    <SelectItem value="america-mexico">América/Ciudad de México</SelectItem>
                    <SelectItem value="europe-madrid">Europa/Madrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <Label>Preferencias estándar</Label>
              <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="font-medium text-slate-800">Notificaciones por correo</p>
                  <p className="text-sm text-slate-600">Recibe novedades y recordatorios importantes.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="font-medium text-slate-800">Resumen semanal</p>
                  <p className="text-sm text-slate-600">Un resumen con métricas y avances clave.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4">
                <div>
                  <p className="font-medium text-slate-800">Modo oscuro</p>
                  <p className="text-sm text-slate-600">Activa la interfaz en tonos oscuros.</p>
                </div>
                <Switch />
              </div>
            </div>

            <div className="space-y-4">
              <Label>Manejar suscripción</Label>
              <div className="rounded-lg border border-slate-200 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Plan actual</p>
                    <p className="text-lg font-semibold text-slate-800">Pro</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Fecha de corte</p>
                    <p className="text-lg font-semibold text-slate-800">15 de marzo, 2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Próximo cobro</p>
                    <p className="text-lg font-semibold text-slate-800">$49</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button>Mejorar plan</Button>
                  <Button variant="outline">Ver historial</Button>
                  <Button variant="destructive">Cancelar suscripción</Button>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button>Guardar Cambios</Button>
            </div>
          </div>
        </TabContentCard>
      </AccountTabContent>
    </AdminTabs>
  );
};

export default Admin;
