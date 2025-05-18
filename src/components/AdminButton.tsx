
import { Engine } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAuth } from "@/context/AuthContext";

const AdminButton = () => {
  const { user } = useAuth();
  
  // Only render the component if the user is an admin
  if (!user?.isAdmin) return null;
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" asChild className="mr-2">
            <Link to="/admin">
              <Engine className="h-5 w-5" />
              <span className="sr-only">Panel de Administración</span>
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Panel de Administración</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default AdminButton;
