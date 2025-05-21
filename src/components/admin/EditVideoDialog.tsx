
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
            <Label htmlFor="edit-level">Nivel</Label>
            <Select 
              value={String(editingVideo.level)}
              onValueChange={(value) => onEditingVideoChange({...editingVideo, level: Number(value)})}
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
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={onSave}>Guardar Cambios</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditVideoDialog;
