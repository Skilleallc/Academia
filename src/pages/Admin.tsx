
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

import AdminTabs, { 
  DashboardTabContent, 
  CoachingTabContent,
  TrainingTabContent,
  AcademiaTabContent,
  VideosTabContent,
  AccountTabContent
} from "@/components/admin/AdminTabs";
import AdminVideoManager from "@/components/admin/AdminVideoManager";
import DashboardStats from "@/components/admin/DashboardStats";
import { TabContentCard } from "@/components/admin/TabContent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
