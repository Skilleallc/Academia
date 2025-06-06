
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { VideoMaterial } from "@/components/training/VideoTypes";

interface EditVideoDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  editingVideo: VideoMaterial | null;
  onEditingVideoChange: (video: VideoMaterial | null) => void;
  onSave: () => void;
}

const EditVideoDialog = ({
  isOpen,
  onOpenChange,
  editingVideo,
  onEditingVideoChange,
  onSave,
}: EditVideoDialogProps) => {
  if (!editingVideo) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar Video</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-3">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Título</Label>
            <Input 
              id="edit-title" 
              value={editingVideo.title} 
              onChange={(e) => onEditingVideoChange({...editingVideo, title: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="edit-description">Descripción</Label>
            <Textarea 
              id="edit-description" 
              value={editingVideo.description}
              onChange={(e) => onEditingVideoChange({...editingVideo, description: e.target.value})} 
              className="min-h-[100px]"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="edit-duration">Duración</Label>
            <Input 
              id="edit-duration" 
              value={editingVideo.duration}
              onChange={(e) => onEditingVideoChange({...editingVideo, duration: e.target.value})} 
              placeholder="ej: 15:30"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={onSave}>Guardar Cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditVideoDialog;
