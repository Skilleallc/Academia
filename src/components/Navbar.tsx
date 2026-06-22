import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import UserProfileMenu from "./UserProfileMenu";
import AdminButton from "./AdminButton";
import NotificationBell from "./NotificationBell";
import logoSrc from "@/assets/logo-skillea.png";

const NAV_LINKS = [
  { label: "Inicio", to: "/" },
  { label: "Academia", to: "/academy" },
  { label: "Asesoría", to: "/asesoria" },
  { label: "Staffing", to: "/staffing" },
  { label: "Nosotros", to: "/nosotros" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: "var(--bg-primary)",
        borderBottom: "1px solid var(--border-light)",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
      }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" aria-label="Skillea — Inicio">
            <img src={logoSrc} alt="Skillea" className="h-12 md:h-14 w-auto" />
          </Link>

          {/* Desktop Links centered */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="nav-link relative text-sm font-medium transition-colors"
                  style={{
                    color: isActive ? "var(--blue-primary)" : "var(--text-secondary)",
                  }}
                >
                  {link.label}
                  <span
                    className="nav-underline absolute -bottom-1.5 left-0 h-[2px] transition-all duration-300"
                    style={{
                      width: isActive ? "100%" : "0%",
                      background: "var(--blue-primary)",
                    }}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-1">
                <NotificationBell />
                <AdminButton />
                <UserProfileMenu />
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-foreground hover:bg-muted"
              >
                <Link to="/login" className="flex items-center gap-1">
                  <LogIn size={16} />
                  <span>Iniciar Sesión</span>
                </Link>
              </Button>
            )}

            <Button
              asChild
              className="btn-golden font-semibold border-0 transition-all duration-300"
            >
              <Link to="/contact">Contáctanos</Link>
            </Button>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center space-x-2">
            {isAuthenticated && (
              <>
                <NotificationBell />
                <AdminButton />
                <UserProfileMenu />
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="text-foreground hover:bg-muted"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 md:hidden animate-fade-in">
            <div className="flex flex-col space-y-2 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className="py-2 font-medium transition-colors"
                    style={{
                      color: isActive ? "var(--blue-primary)" : "var(--text-secondary)",
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {!isAuthenticated && (
                <>
                  <Button
                    variant="outline"
                    asChild
                    className="w-full flex justify-center items-center gap-1"
                  >
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <LogIn size={18} />
                      <span>Iniciar Sesión</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="w-full flex justify-center items-center gap-1"
                    variant="outline"
                  >
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                      <UserPlus size={18} />
                      <span>Registrarse</span>
                    </Link>
                  </Button>
                </>
              )}

              <Button asChild className="w-full btn-golden font-semibold border-0">
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                  Contáctanos
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
