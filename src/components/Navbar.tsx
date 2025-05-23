
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import UserProfileMenu from "./UserProfileMenu";
import AdminButton from "./AdminButton";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-primary">
            CareerLaunchpad
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium">
              Inicio
            </Link>
            <Link to="/recruitment" className="text-gray-700 hover:text-primary font-medium">
              Reclutamiento
            </Link>
            <Link to="/training" className="text-gray-700 hover:text-primary font-medium">
              Formación
            </Link>
            <Link to="/material-audiovisual" className="text-gray-700 hover:text-primary font-medium">
              Material Audiovisual
            </Link>
            
            {isAuthenticated ? (
              <div className="flex items-center">
                <AdminButton />
                <UserProfileMenu />
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" asChild className="flex items-center gap-1">
                  <Link to="/login">
                    <LogIn size={18} />
                    <span>Iniciar Sesión</span>
                  </Link>
                </Button>
                <Button size="sm" asChild className="flex items-center gap-1">
                  <Link to="/signup">
                    <UserPlus size={18} />
                    <span>Registrarse</span>
                  </Link>
                </Button>
              </div>
            )}
            
            <Button asChild>
              <Link to="/contact">Contáctanos</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {isAuthenticated && (
              <>
                <AdminButton />
                <UserProfileMenu />
              </>
            )}
            <Button variant="ghost" size="icon" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mt-4 md:hidden animate-fade-in">
            <div className="flex flex-col space-y-4 py-4">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link 
                to="/recruitment" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Reclutamiento
              </Link>
              <Link 
                to="/training" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Formación
              </Link>
              <Link 
                to="/material-audiovisual" 
                className="text-gray-700 hover:text-primary font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Material Audiovisual
              </Link>
              
              {!isAuthenticated && (
                <>
                  <Button variant="outline" asChild className="w-full flex justify-center items-center gap-1">
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <LogIn size={18} />
                      <span>Iniciar Sesión</span>
                    </Link>
                  </Button>
                  <Button variant="default" asChild className="w-full flex justify-center items-center gap-1">
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                      <UserPlus size={18} />
                      <span>Registrarse</span>
                    </Link>
                  </Button>
                </>
              )}
              
              <Button asChild className="w-full">
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contáctanos</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
