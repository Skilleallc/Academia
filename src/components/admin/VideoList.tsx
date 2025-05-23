
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell
} from "@/components/ui/table";
import { Folder, Pencil, Trash2, Upload } from "lucide-react";
import { VideoMaterial } from "@/components/training/VideoTypes";

interface VideoListProps {
  videos: VideoMaterial[];
  onEdit: (video: VideoMaterial) => void;
  onDelete: (videoId: string) => void;
  onPublish?: (video: VideoMaterial) => void;
  showPublishButton?: boolean;
}

const VideoList = ({ 
  videos, 
  onEdit, 
  onDelete, 
  onPublish, 
  showPublishButton = false 
}: VideoListProps) => {
  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <Folder className="h-12 w-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-600">No hay videos disponibles</h3>
        <p className="text-sm text-gray-500 mt-1">
          Los videos que subas aparecerán aquí
        </p>
      </div>
    );
  }

  return (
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
              <TableCell>{typeof video.createdAt === 'object' ? new Date(video.createdAt).toLocaleDateString() : 'N/A'}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  {showPublishButton && onPublish && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="text-green-500 hover:text-green-700" 
                      onClick={() => onPublish(video)}
                    >
                      <Upload size={16} className="mr-1" />
                      Publicar
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onEdit(video)}
                  >
                    <Pencil size={16} className="mr-1" />
                    Editar
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-red-500 hover:text-red-700" 
                    onClick={() => onDelete(video.id)}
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
  );
};

export default VideoList;
