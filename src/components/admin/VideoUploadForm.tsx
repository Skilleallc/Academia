
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Video } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VideoMaterial } from "@/components/training/VideoTypes";

interface VideoUploadFormProps {
  onVideoUploaded: (newVideo: VideoMaterial) => void;
}

const VideoUploadForm = ({ onVideoUploaded }: VideoUploadFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [videoLevel, setVideoLevel] = useState<number>(1);
  const [videoDuration, setVideoDuration] = useState<string>("");

  // Helper function to format duration in MM:SS format
  const formatDuration = (durationInSeconds: number): string => {
    const minutes = Math.floor(durationInSeconds / 60);
    const seconds = Math.floor(durationInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const file = files[0];
      setVideoFile(file);
      
      // Create a URL for the video file
      const videoURL = URL.createObjectURL(file);
      
      // Create a video element to get the duration
      const video = document.createElement("video");
      video.addEventListener("loadedmetadata", () => {
        // Once metadata is loaded, we can get the duration
        const duration = formatDuration(video.duration);
        setVideoDuration(duration);
        
        // Revoke the object URL to free memory
        URL.revokeObjectURL(videoURL);
      });
      
      // Handle errors in case the video format is not supported
      video.addEventListener("error", () => {
        toast.error("No se pudo determinar la duración del video");
        URL.revokeObjectURL(videoURL);
      });
      
      // Set the source and load the video
      video.src = videoURL;
      video.load();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !videoFile) {
      toast.error("Por favor completa todos los campos y sube un video");
      return;
    }
    
    if (!videoDuration) {
      toast.error("No se pudo determinar la duración del video");
      return;
    }
    
    setIsUploading(true);
    
    try {
      // Generate a random thumbnail from unsplash
      const thumbnailUrl = `https://source.unsplash.com/random/800x450/?${encodeURIComponent(title.split(' ')[0])}`;
      
      // Create a new video URL (in a real app, this would be a server upload)
      const videoUrl = URL.createObjectURL(videoFile);
      
      // Create the new video object with the real duration
      const newVideo: VideoMaterial = {
        id: String(Date.now()),
        title,
        description,
        videoUrl,
        level: videoLevel,
        duration: videoDuration,
        thumbnail: thumbnailUrl
      };
      
      // Notify parent component
      onVideoUploaded(newVideo);
      
      // Clear the form
      setTitle("");
      setDescription("");
      setVideoFile(null);
      setVideoDuration("");
      
      toast.success("¡Video de formación subido exitosamente!");
    } catch (error) {
      console.error("Error al subir el archivo:", error);
      toast.error("Error al subir el archivo. Inténtalo de nuevo.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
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
                <div className="space-y-1">
                  <span className="text-sm text-primary font-medium block">
                    {videoFile.name}
                  </span>
                  {videoDuration && (
                    <span className="text-xs text-gray-500 block">
                      Duración: {videoDuration}
                    </span>
                  )}
                </div>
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
  );
};

export default VideoUploadForm;
