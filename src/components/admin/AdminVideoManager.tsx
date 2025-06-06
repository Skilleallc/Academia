
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { VideoMaterial } from "@/components/training/VideoTypes";
import VideoUploadForm from "./VideoUploadForm";
import VideoList from "./VideoList";
import EditVideoDialog from "./EditVideoDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AdminVideoManager = () => {
  const [videos, setVideos] = useState<VideoMaterial[]>([]);
  const [editingVideo, setEditingVideo] = useState<VideoMaterial | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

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

  const handleVideoUploaded = (newVideo: VideoMaterial) => {
    const videoWithPublishState = {
      ...newVideo,
      isPublished: false
    };
    
    const updatedVideos = [videoWithPublishState, ...videos];
    setVideos(updatedVideos);
    localStorage.setItem("adminUploadedVideos", JSON.stringify(updatedVideos));
  };

  const handleEditVideo = (video: VideoMaterial) => {
    setEditingVideo(video);
    setIsEditDialogOpen(true);
  };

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

  const handlePublishVideo = (video: VideoMaterial) => {
    try {
      const isCurrentlyPublished = video.isPublished || false;
      
      const updatedVideos = videos.map(v => 
        v.id === video.id 
          ? { ...v, isPublished: !isCurrentlyPublished } 
          : v
      );
      
      setVideos(updatedVideos);
      localStorage.setItem("adminUploadedVideos", JSON.stringify(updatedVideos));
      
      toast.success(
        isCurrentlyPublished
          ? "Video retirado de publicación correctamente" 
          : "Video publicado correctamente"
      );
    } catch (error) {
      toast.error("Error al publicar el video");
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Subir Nuevo Video de Formación</CardTitle>
        </CardHeader>
        <CardContent>
          <VideoUploadForm onVideoUploaded={handleVideoUploaded} />
        </CardContent>
      </Card>
      
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Videos de Formación</CardTitle>
        </CardHeader>
        <CardContent>
          <VideoList 
            videos={videos}
            onEdit={handleEditVideo}
            onDelete={handleDeleteVideo}
            onPublish={handlePublishVideo}
            showPublishButton={true}
          />
        </CardContent>
      </Card>

      <EditVideoDialog 
        isOpen={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        editingVideo={editingVideo}
        onEditingVideoChange={setEditingVideo}
        onSave={saveEditedVideo}
      />
    </>
  );
};

export default AdminVideoManager;
