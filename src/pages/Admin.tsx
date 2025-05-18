import { useState, useEffect } from "react";
import { Navigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Upload, Video, Folder, BriefcaseBusiness, 
  Users, GraduationCap, BarChart, Settings, 
  Home, List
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

// Simulación de autenticación - en un caso real, esto vendría de un contexto de autenticación
const useAuth = () => {
  // Simular un usuario autenticado (en producción, esto vendría de tu sistema de autenticación real)
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isAdmin, setIsAdmin] = useState(true);
  
  return { isAuthenticated, isAdmin };
};

// Interfaz para los cursos
interface Course {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  createdAt: Date;
  level?: number; // Nuevo campo para nivel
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

const Admin = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [videoLevel, setVideoLevel] = useState<number>(1);
  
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

  // Si el usuario no está autenticado o no es administrador, redirigir
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  // En una implementación real, aquí cargarías los cursos desde tu backend
  useEffect(() => {
    // Simulamos datos de ejemplo
    const mockCourses: Course[] = [
      {
        id: "1",
        title: "Introducción a React",
        description: "Curso básico para aprender los fundamentos de React",
        videoUrl: "/videos/react-intro.mp4",
        createdAt: new Date(2023, 5, 15),
        level: 1
      },
      {
        id: "2",
        title: "TypeScript Avanzado",
        description: "Conceptos avanzados de TypeScript para desarrollo frontend",
        videoUrl: "/videos/typescript-advanced.mp4",
        createdAt: new Date(2023, 6, 20),
        level: 2
      }
    ];
    
    setCourses(mockCourses);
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
      // Aquí iría la lógica real de carga al servidor
      // Simulamos una carga exitosa después de un tiempo
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulamos agregar el nuevo curso a la lista
      const newCourse: Course = {
        id: String(Date.now()),
        title,
        description,
        videoUrl: URL.createObjectURL(videoFile),
        createdAt: new Date(),
        level: videoLevel
      };
      
      setCourses([newCourse, ...courses]);
      
      // Limpiar el formulario
      setTitle("");
      setDescription("");
      setVideoFile(null);
      
      toast.success("¡Material de curso subido exitosamente!");
    } catch (error) {
      console.error("Error al subir el archivo:", error);
      toast.error("Error al subir el archivo. Inténtalo de nuevo.");
    } finally {
      setIsUploading(false);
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
      
      <Tabs defaultValue="dashboard" className="w-full">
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
          <TabsTrigger value="courses">
            <Video size={18} className="mr-2" />
            Materiales
          </TabsTrigger>
          <TabsTrigger value="audiovisual">
            <List size={18} className="mr-2" />
            Audiovisuales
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
                    <Label>T��tulo de la oferta</Label>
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
        
        {/* Pestaña de Materiales de Curso */}
        <TabsContent value="courses">
          <Card>
            <CardHeader>
              <CardTitle>Subir Nuevo Material de Curso</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título del Material</Label>
                    <Input 
                      id="title" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      placeholder="Ej: Introducción a React"
                      disabled={isUploading}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea 
                      id="description" 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Escribe una descripción detallada del material..."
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
                      <span>Subir Material</span>
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Materiales de Curso Existentes</CardTitle>
            </CardHeader>
            <CardContent>
              {courses.length > 0 ? (
                <div className="space-y-4">
                  {courses.map((course) => (
                    <div 
                      key={course.id} 
                      className="border rounded-lg p-4 flex justify-between items-start"
                    >
                      <div>
                        <h3 className="font-medium">{course.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {course.description.substring(0, 100)}
                          {course.description.length > 100 ? "..." : ""}
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                          Subido el {course.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">Ver</Button>
                        <Button size="sm" variant="outline" className="text-red-500">Eliminar</Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Folder className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-600">No hay materiales disponibles</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Los materiales que subas aparecerán aquí
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Nueva Pestaña de Materiales Audiovisuales */}
        <TabsContent value="audiovisual">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Material Audiovisual</CardTitle>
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
                          <SelectItem value="1">Nivel 1 (Básico)</SelectItem>
                          <SelectItem value="2">Nivel 2 (Intermedio)</SelectItem>
                          <SelectItem value="3">Nivel 3 (Avanzado)</SelectItem>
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
                        accept="video/mp4"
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
                            Haz clic para seleccionar un archivo de video MP4 o arrástralo aquí
                          </span>
                        )}
                        <span className="text-xs text-gray-400 mt-2">
                          Solo se permiten archivos en formato MP4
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
              <CardTitle className="flex items-center">
                <List className="mr-2" size={20} />
                <span>Materiales Audiovisuales por Nivel</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="1">
                <TabsList className="mb-4">
                  <TabsTrigger value="1">Nivel 1</TabsTrigger>
                  <TabsTrigger value="2">Nivel 2</TabsTrigger>
                  <TabsTrigger value="3">Nivel 3</TabsTrigger>
                  <TabsTrigger value="all">Todos</TabsTrigger>
                </TabsList>
                
                {[1, 2, 3, "all"].map((level) => (
                  <TabsContent key={level} value={String(level)}>
                    {courses.filter(course => level === "all" || course.level === Number(level)).length > 0 ? (
                      <div className="space-y-4">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Título</TableHead>
                              <TableHead>Nivel</TableHead>
                              <TableHead>Fecha de Creación</TableHead>
                              <TableHead>Acciones</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {courses
                              .filter(course => level === "all" || course.level === Number(level))
                              .map((course) => (
                                <TableRow key={course.id}>
                                  <TableCell className="font-medium">{course.title}</TableCell>
                                  <TableCell>Nivel {course.level || 1}</TableCell>
                                  <TableCell>{course.createdAt.toLocaleDateString()}</TableCell>
                                  <TableCell>
                                    <div className="flex space-x-2">
                                      <Button size="sm" variant="outline">
                                        <Link to="/training-materials">Ver</Link>
                                      </Button>
                                      <Button size="sm" variant="outline" className="text-red-500">Eliminar</Button>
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
                        <h3 className="text-lg font-medium text-gray-600">
                          No hay videos disponibles{level !== "all" ? ` para el Nivel ${level}` : ""}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          Los videos que subas aparecerán aquí
                        </p>
                      </div>
                    )}
                  </TabsContent>
                ))}
              </Tabs>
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
    </div>
  );
};

export default Admin;
