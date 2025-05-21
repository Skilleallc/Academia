
import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { VideoMaterial } from "@/components/training/VideoTypes";

// Import the new components
import AdminTabs, { 
  DashboardTabContent, 
  RecruitmentTabContent,
  TrainingTabContent,
  AcademyTabContent,
  VideosTabContent,
  AccountTabContent
} from "@/components/admin/AdminTabs";
import VideoUploadForm from "@/components/admin/VideoUploadForm";
import VideoList from "@/components/admin/VideoList";
import EditVideoDialog from "@/components/admin/EditVideoDialog";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Admin = () => {
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.isAdmin;
  const [videos, setVideos] = useState<VideoMaterial[]>([]);
  const [editingVideo, setEditingVideo] = useState<VideoMaterial | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  // Datos simulados para estadísticas
  const [stats] = useState<{
    recruitment: {
      views: number;
      applications: number;
      conversions: number;
      lastMonth: {
        views: number;
        applications: number;
        conversions: number;
      };
    };
    training: {
      views: number;
      applications: number;
      conversions: number;
      lastMonth: {
        views: number;
        applications: number;
        conversions: number;
      };
    };
    academy: {
      views: number;
      applications: number;
      conversions: number;
      lastMonth: {
        views: number;
        applications: number;
        conversions: number;
      };
    };
  }>({
    recruitment: {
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

  // If the user is not authenticated or not admin, redirect
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  // Load videos from localStorage
  useEffect(() => {
    const savedVideos = localStorage.getItem("adminUploadedVideos");
    if (savedVideos) {
      try {
        const parsedVideos = JSON.parse(savedVideos);
        setVideos(parsedVideos);
      } catch (error) {
        console.error("Error parsing saved videos:", error);
      }
    }
  }, []);

  // Video upload handler
  const handleVideoUploaded = (newVideo: VideoMaterial) => {
    const updatedVideos = [newVideo, ...videos];
    setVideos(updatedVideos);
    localStorage.setItem("adminUploadedVideos", JSON.stringify(updatedVideos));
  };

  // Function to handle editing video
  const handleEditVideo = (video: VideoMaterial) => {
    setEditingVideo(video);
    setIsEditDialogOpen(true);
  };

  // Function to save edited video
  const saveEditedVideo = () => {
    if (!editingVideo) return;
    
    try {
      const updatedVideos = videos.map(video => 
        video.id === editingVideo.id ? editingVideo : video
      );
      
      setVideos(updatedVideos);
      localStorage.setItem("adminUploadedVideos", JSON.stringify(updatedVideos));
      
      setIsEditDialogOpen(false);
      setEditingVideo(null);
      
      toast.success("Video actualizado correctamente");
    } catch (error) {
      toast.error("Error al actualizar el video");
    }
  };

  // Function to delete video
  const handleDeleteVideo = (videoId: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este video?")) {
      try {
        const updatedVideos = videos.filter(video => video.id !== videoId);
        setVideos(updatedVideos);
        localStorage.setItem("adminUploadedVideos", JSON.stringify(updatedVideos));
        toast.success("Video eliminado correctamente");
      } catch (error) {
        toast.error("Error al eliminar el video");
      }
    }
  };

  return (
    <AdminTabs>
      <DashboardTabContent>
        <DashboardStats stats={stats} />
      </DashboardTabContent>
      
      <RecruitmentTabContent>
        <TabContentCard title="Gestionar Servicios de Reclutamiento">
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Título de la oferta</Label>
                <Input placeholder="Ej: Especialista en desarrollo frontend" />
              </div>
              
              <div className="space-y-2">
                <Label>Descripción</Label>
                <Textarea placeholder="Descripción detallada del puesto..." className="min-h-[120px]" />
              </div>
              
              <div className="space-y-2">
                <Label>Requerimientos</Label>
                <Textarea placeholder="Experiencia, habilidades requeridas..." className="min-h-[120px]" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Ubicación</Label>
                  <Input placeholder="Ej: Ciudad, País o Remoto" />
                </div>
                <div className="space-y-2">
                  <Label>Tipo de Contrato</Label>
                  <Input placeholder="Ej: Tiempo completo, Medio tiempo" />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button>Publicar Oferta</Button>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">Ofertas Activas</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Aplicaciones</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Desarrollador Full Stack</TableCell>
                    <TableCell>Ciudad de México</TableCell>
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
                  <TableRow>
                    <TableCell className="font-medium">UX/UI Designer</TableCell>
                    <TableCell>Remoto</TableCell>
                    <TableCell>8</TableCell>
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
      </RecruitmentTabContent>
      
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
            
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">Cursos Activos</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Duración</TableHead>
                    <TableHead>Inscritos</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Master en Entrevistas Técnicas</TableCell>
                    <TableCell>6 semanas</TableCell>
                    <TableCell>24</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Activo
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Editar</Button>
                        <Button size="sm" variant="outline" className="text-red-500">Pausar</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Coaching para CV</TableCell>
                    <TableCell>2 semanas</TableCell>
                    <TableCell>18</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Activo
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
            
            {/* Video Upload Section in Training Tab */}
            <div className="mt-8 border-t pt-8">
              <h3 className="text-lg font-medium mb-4">Subir Material Audiovisual</h3>
              <VideoUploadForm onVideoUploaded={handleVideoUploaded} />
            </div>
          </div>
        </TabContentCard>
      </TrainingTabContent>
      
      <AcademyTabContent>
        <TabContentCard title="Gestionar Academia Profesional">
          <div className="space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Título del Programa</Label>
                <Input placeholder="Ej: Programa de Inglés Corporativo" />
              </div>
              
              <div className="space-y-2">
                <Label>Descripción</Label>
                <Textarea placeholder="Descripción detallada del programa..." className="min-h-[120px]" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Duración</Label>
                  <Input placeholder="Ej: 3 meses" />
                </div>
                <div className="space-y-2">
                  <Label>Nivel</Label>
                  <Input placeholder="Ej: Intermedio" />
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
                    <TableHead>Título</TableHead>
                    <TableHead>Nivel</TableHead>
                    <TableHead>Estudiantes</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Inglés para TI</TableCell>
                    <TableCell>Intermedio-Avanzado</TableCell>
                    <TableCell>32</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Activo
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Editar</Button>
                        <Button size="sm" variant="outline" className="text-red-500">Pausar</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Desarrollo de Soft Skills</TableCell>
                    <TableCell>Todos los niveles</TableCell>
                    <TableCell>28</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Activo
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
      </AcademyTabContent>
      
      <VideosTabContent>
        <TabContentCard title="Subir Nuevo Video de Formación">
          <VideoUploadForm onVideoUploaded={handleVideoUploaded} />
        </TabContentCard>
        
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Videos de Formación</CardTitle>
          </CardHeader>
          <CardContent>
            <VideoList 
              videos={videos}
              onEdit={handleEditVideo}
              onDelete={handleDeleteVideo}
            />
          </CardContent>
        </Card>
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

      {/* Dialog for editing videos */}
      <EditVideoDialog 
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        editingVideo={editingVideo}
        onEditingVideoChange={setEditingVideo}
        onSave={saveEditedVideo}
      />
    </AdminTabs>
  );
};

export default Admin;
