
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogFooter, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";

interface PremiumDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  completedVideo: string | null;
}

const PremiumDialog: React.FC<PremiumDialogProps> = ({ open, onOpenChange, completedVideo }) => {
  const navigate = useNavigate();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">¡Desbloquea Todo el Contenido!</DialogTitle>
          <DialogDescription className="text-center pt-2">
            {completedVideo ? (
              <div className="mb-4">
                <div className="bg-green-100 text-green-800 p-3 rounded-md mb-4">
                  ¡Felicidades! Has completado el Nivel 1. Desbloquea niveles avanzados para seguir aprendiendo.
                </div>
              </div>
            ) : (
              <span>Para acceder a material formativo avanzado</span>
            )}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl mb-2">Plan Premium</h3>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-2">
                  <svg className="w-3 h-3 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                  </svg>
                </div>
                Acceso a todos los niveles de formación
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-2">
                  <svg className="w-3 h-3 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                  </svg>
                </div>
                Material formativo exclusivo
              </li>
              <li className="flex items-center">
                <div className="bg-green-500 rounded-full p-1 mr-2">
                  <svg className="w-3 h-3 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                  </svg>
                </div>
                Certificados de finalización
              </li>
            </ul>
            <p className="text-2xl font-bold mb-4">$29.99</p>
          </div>
        </div>
        
        <DialogFooter className="sm:justify-center">
          <Button
            onClick={() => {
              onOpenChange(false);
              navigate('/checkout');
            }}
            className="w-full sm:w-auto"
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Comprar Ahora
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PremiumDialog;
