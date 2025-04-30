
import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Video, Folder } from "lucide-react";
import { toast } from "sonner";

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
}

const Admin = () => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);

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
        createdAt: new Date(2023, 5, 15)
      },
      {
        id: "2",
        title: "TypeScript Avanzado",
        description: "Conceptos avanzados de TypeScript para desarrollo frontend",
        videoUrl: "/videos/typescript-advanced.mp4",
        createdAt: new Date(2023, 6, 20)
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
        createdAt: new Date()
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

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Panel de Administración</h1>
      
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="upload">Subir Material</TabsTrigger>
          <TabsTrigger value="manage">Gestionar Cursos</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upload">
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
        </TabsContent>
        
        <TabsContent value="manage">
          <Card>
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
      </Tabs>
    </div>
  );
};

export default Admin;
