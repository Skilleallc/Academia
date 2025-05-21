
import { useState, useEffect } from "react";
import { Navigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Upload, Video, Folder, BriefcaseBusiness, 
  Users, GraduationCap, BarChart, Settings, 
  Home, Pencil, Trash2
} from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { 
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell
} from "@/components/ui/table";
import { useAuth } from "@/context/AuthContext";

// Interfaz para materiales de video
interface VideoMaterial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  createdAt: Date;
  level: number;
  duration: string;
  thumbnail?: string;
}

// Interfaz para las estadísticas
interface Stats {
  views: number;
  applications: number;
  conversions: number;
  lastMonth: {
    views: number;
    applications: number;
    conversions: number;
  };
}

// Helper function to generate random duration string (for demo purposes)
const generateRandomDuration = () => {
  const minutes = Math.floor(Math.random() * 30) + 5; // 5-35 minutes
  const seconds = Math.floor(Math.random() * 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const Admin = () => {
  const { isAuthenticated, user } = useAuth();
  const isAdmin = user?.isAdmin;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [videos, setVideos] = useState<VideoMaterial[]>([]);
  const [videoLevel, setVideoLevel] = useState<number>(1);
  const [editingVideo, setEditingVideo] = useState<VideoMaterial | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  // Datos simulados para estadísticas
  const [stats, setStats] = useState<{
    recruitment: Stats;
    training: Stats;
    academy: Stats;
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      setVideoFile(files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !videoFile) {
      toast.error("Por favor completa todos los campos y sube un video");
      return;
    }
    
    setIsUploading(true);
    
    try {
      // Generate a random thumbnail from unsplash
      const thumbnailUrl = `https://source.unsplash.com/random/800x450/?${encodeURIComponent(title.split(' ')[0])}`;
      
      // Create a new video URL (in a real app, this would be a server upload)
      const videoUrl = URL.createObjectURL(videoFile);
      
      // Generate a random duration for demo purposes
      const duration = generateRandomDuration();
      
      // Create the new video object
      const newVideo: VideoMaterial = {
        id: String(Date.now()),
        title,
        description,
        videoUrl,
        createdAt: new Date(),
        level: videoLevel,
        duration,
        thumbnail: thumbnailUrl
      };
      
      // Update the local state
      const updatedVideos = [newVideo, ...videos];
      setVideos(updatedVideos);
      
      // Save to localStorage
      localStorage.setItem("adminUploadedVideos", JSON.stringify(updatedVideos));
      
      // Clear the form
      setTitle("");
      setDescription("");
      setVideoFile(null);
      
      toast.success("¡Video de formación subido exitosamente!");
    } catch (error) {
      console.error("Error al subir el archivo:", error);
      toast.error("Error al subir el archivo. Inténtalo de nuevo.");
    } finally {
      setIsUploading(false);
    }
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

  const calculateGrowth = (current: number, previous: number) => {
    const growth = ((current - previous) / previous) * 100;
    return growth.toFixed(1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <Button asChild variant="outline" size="sm">
          <Link to="/">
            <Home size={18} className="mr-2" />
            Volver al Inicio
          </Link>
        </Button>
      </div>
      
      <Tabs defaultValue="videos" className="w-full">
        <TabsList className="mb-6 flex flex-wrap">
          <TabsTrigger value="dashboard">
            <BarChart size={18} className="mr-2" />
            Estadísticas
          </TabsTrigger>
          <TabsTrigger value="recruitment">
            <BriefcaseBusiness size={18} className="mr-2" />
            Reclutamiento
          </TabsTrigger>
          <TabsTrigger value="training">
            <Users size={18} className="mr-2" />
            Formación
          </TabsTrigger>
          <TabsTrigger value="academy">
            <GraduationCap size={18} className="mr-2" />
            Academia
          </TabsTrigger>
          <TabsTrigger value="videos">
            <Video size={18} className="mr-2" />
            Videos
          </TabsTrigger>
          <TabsTrigger value="account">
            <Settings size={18} className="mr-2" />
            Cuenta
          </TabsTrigger>
        </TabsList>
        
        {/* Panel de Estadísticas */}
        <TabsContent value="dashboard">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BriefcaseBusiness size={20} className="mr-2 text-primary" />
                  Reclutamiento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-500">Visitas</span>
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(stats.recruitment.views, stats.recruitment.lastMonth.views)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold">{stats.recruitment.views}</div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-500">Aplicaciones</span>
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(stats.recruitment.applications, stats.recruitment.lastMonth.applications)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold">{stats.recruitment.applications}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users size={20} className="mr-2 text-primary" />
                  Formación
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-500">Visitas</span>
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(stats.training.views, stats.training.lastMonth.views)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold">{stats.training.views}</div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-500">Inscripciones</span>
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(stats.training.applications, stats.training.lastMonth.applications)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold">{stats.training.applications}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <GraduationCap size={20} className="mr-2 text-primary" />
                  Academia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-500">Visitas</span>
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(stats.academy.views, stats.academy.lastMonth.views)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold">{stats.academy.views}</div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-500">Matriculaciones</span>
                      <span className="text-sm text-green-600">
                        +{calculateGrowth(stats.academy.applications, stats.academy.lastMonth.applications)}%
                      </span>
                    </div>
                    <div className="text-2xl font-bold">{stats.academy.applications}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Rendimiento General</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Servicio</TableHead>
                    <TableHead>Visitas</TableHead>
                    <TableHead>Aplicaciones</TableHead>
                    <TableHead>Conversiones</TableHead>
                    <TableHead>Tasa</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Reclutamiento</TableCell>
                    <TableCell>{stats.recruitment.views}</TableCell>
                    <TableCell>{stats.recruitment.applications}</TableCell>
                    <TableCell>{stats.recruitment.conversions}</TableCell>
                    <TableCell>
                      {((stats.recruitment.conversions / stats.recruitment.views) * 100).toFixed(1)}%
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Formación</TableCell>
                    <TableCell>{stats.training.views}</TableCell>
                    <TableCell>{stats.training.applications}</TableCell>
                    <TableCell>{stats.training.conversions}</TableCell>
                    <TableCell>
                      {((stats.training.conversions / stats.training.views) * 100).toFixed(1)}%
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Academia</TableCell>
                    <TableCell>{stats.academy.views}</TableCell>
                    <TableCell>{stats.academy.applications}</TableCell>
                    <TableCell>{stats.academy.conversions}</TableCell>
                    <TableCell>
                      {((stats.academy.conversions / stats.academy.views) * 100).toFixed(1)}%
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Pestaña de Reclutamiento */}
        <TabsContent value="recruitment">
          <Card>
            <CardHeader>
              <CardTitle>Gestionar Servicios de Reclutamiento</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Pestaña de Formación */}
        <TabsContent value="training">
          <Card>
            <CardHeader>
              <CardTitle>Gestionar Servicios de Formación</CardTitle>
            </CardHeader>
            <CardContent>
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
                
                {/* Adding Video Upload Section to Training Tab */}
                <div className="mt-8 border-t pt-8">
                  <h3 className="text-lg font-medium mb-4">Subir Material Audiovisual</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="title">Título del Video</Label>
                          <Input 
                            id="title" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            placeholder="Ej: Técnicas para Entrevistas Exitosas"
                            disabled={isUploading}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="level">Nivel</Label>
                          <Select 
                            value={String(videoLevel)}
                            onValueChange={(value) => setVideoLevel(Number(value))}
                            disabled={isUploading}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona el nivel" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">Nivel 1 (Básico - Gratis)</SelectItem>
                              <SelectItem value="2">Nivel 2 (Intermedio - Premium)</SelectItem>
                              <SelectItem value="3">Nivel 3 (Avanzado - Premium)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="description">Descripción</Label>
                        <Textarea 
                          id="description" 
                          value={description} 
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Escribe una descripción detallada del video..."
                          className="min-h-[120px]"
                          disabled={isUploading}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="video">Archivo de Video</Label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <Input 
                            id="video" 
                            type="file" 
                            accept="video/*"
                            onChange={handleFileChange}
                            className="hidden"
                            disabled={isUploading}
                          />
                          <label htmlFor="video" className="cursor-pointer flex flex-col items-center justify-center">
                            <Video className="h-10 w-10 text-gray-400 mb-2" />
                            {videoFile ? (
                              <span className="text-sm text-primary font-medium">
                                {videoFile.name}
                              </span>
                            ) : (
                              <span className="text-sm text-gray-500">
                                Haz clic para seleccionar un archivo de video o arrástralo aquí
                              </span>
                            )}
                            <span className="text-xs text-gray-400 mt-2">
                              Formatos recomendados: MP4, WebM
                            </span>
                          </label>
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full"
                        disabled={isUploading}
                      >
                        {isUploading ? (
                          <span>Subiendo...</span>
                        ) : (
                          <>
                            <Upload size={18} className="mr-2" />
                            <span>Subir Video</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Pestaña de Academia */}
        <TabsContent value="academy">
          <Card>
            <CardHeader>
              <CardTitle>Gestionar Academia Profesional</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Pestaña de Videos - Reemplaza la antigua pestaña de Materials de Curso */}
        <TabsContent value="videos">
          <Card>
            <CardHeader>
              <CardTitle>Subir Nuevo Video de Formación</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="title">Título del Video</Label>
                      <Input 
                        id="title" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        placeholder="Ej: Técnicas para Entrevistas Exitosas"
                        disabled={isUploading}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="level">Nivel</Label>
                      <Select 
                        value={String(videoLevel)}
                        onValueChange={(value) => setVideoLevel(Number(value))}
                        disabled={isUploading}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona el nivel" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Nivel 1 (Básico - Gratis)</SelectItem>
                          <SelectItem value="2">Nivel 2 (Intermedio - Premium)</SelectItem>
                          <SelectItem value="3">Nivel 3 (Avanzado - Premium)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea 
                      id="description" 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Escribe una descripción detallada del video..."
                      className="min-h-[120px]"
                      disabled={isUploading}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="video">Archivo de Video</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Input 
                        id="video" 
                        type="file" 
                        accept="video/*"
                        onChange={handleFileChange}
                        className="hidden"
                        disabled={isUploading}
                      />
                      <label htmlFor="video" className="cursor-pointer flex flex-col items-center justify-center">
                        <Video className="h-10 w-10 text-gray-400 mb-2" />
                        {videoFile ? (
                          <span className="text-sm text-primary font-medium">
                            {videoFile.name}
                          </span>
                        ) : (
                          <span className="text-sm text-gray-500">
                            Haz clic para seleccionar un archivo de video o arrástralo aquí
                          </span>
                        )}
                        <span className="text-xs text-gray-400 mt-2">
                          Formatos recomendados: MP4, WebM
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <span>Subiendo...</span>
                  ) : (
                    <>
                      <Upload size={18} className="mr-2" />
                      <span>Subir Video</span>
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Videos de Formación</CardTitle>
            </CardHeader>
            <CardContent>
              {videos.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Título</TableHead>
                        <TableHead>Nivel</TableHead>
                        <TableHead>Duración</TableHead>
                        <TableHead>Fecha de creación</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {videos.map((video) => (
                        <TableRow key={video.id}>
                          <TableCell className="font-medium">{video.title}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              video.level === 1 
                                ? 'bg-blue-100 text-blue-800' 
                                : video.level === 2 
                                ? 'bg-amber-100 text-amber-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              Nivel {video.level}
                            </span>
                          </TableCell>
                          <TableCell>{video.duration}</TableCell>
                          <TableCell>{new Date(video.createdAt).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditVideo(video)}
                              >
                                <Pencil size={16} className="mr-1" />
                                Editar
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="text-red-500 hover:text-red-700" 
                                onClick={() => handleDeleteVideo(video.id)}
                              >
                                <Trash2 size={16} className="mr-1" />
                                Eliminar
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Folder className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-600">No hay videos disponibles</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Los videos que subas aparecerán aquí
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Pestaña de Configuración de Cuenta */}
        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>Configuración de Cuenta</CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialog for editing videos */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Video</DialogTitle>
          </DialogHeader>
          {editingVideo && (
            <div className="space-y-4 py-3">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Título</Label>
                <Input 
                  id="edit-title" 
                  value={editingVideo.title} 
                  onChange={(e) => setEditingVideo({...editingVideo, title: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-description">Descripción</Label>
                <Textarea 
                  id="edit-description" 
                  value={editingVideo.description}
                  onChange={(e) => setEditingVideo({...editingVideo, description: e.target.value})} 
                  className="min-h-[100px]"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-level">Nivel</Label>
                <Select 
                  value={String(editingVideo.level)}
                  onValueChange={(value) => setEditingVideo({...editingVideo, level: Number(value)})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona el nivel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Nivel 1 (Básico - Gratis)</SelectItem>
                    <SelectItem value="2">Nivel 2 (Intermedio - Premium)</SelectItem>
                    <SelectItem value="3">Nivel 3 (Avanzado - Premium)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancelar</Button>
            <Button onClick={saveEditedVideo}>Guardar Cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
