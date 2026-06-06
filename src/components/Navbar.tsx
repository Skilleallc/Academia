import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import UserProfileMenu from "./UserProfileMenu";
import AdminButton from "./AdminButton";
import logoAsset from "@/assets/logo-skillea.png.asset.json";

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

  const headerStyle = scrolled
    ? {
        background:
          "linear-gradient(90deg, rgba(13,17,23,0.95) 0%, rgba(27,42,107,0.95) 100%)",
        borderBottom: "1px solid rgba(126, 200, 227, 0.15)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }
    : {
        background:
          "linear-gradient(90deg, rgba(13,17,23,0.6) 0%, rgba(27,42,107,0.6) 100%)",
        borderBottom: "1px solid transparent",
      };

  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-500"
      style={headerStyle}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/logo.png"
              alt="Skillea"
              className="h-9 w-auto"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="text-xl font-bold text-white tracking-tight">
              Skillea
            </span>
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
                  style={{ color: isActive ? "#7EC8E3" : "#94a3b8" }}
                >
                  {link.label}
                  <span
                    className="nav-underline absolute -bottom-1 left-0 h-[2px] transition-all duration-300"
                    style={{
                      width: isActive ? "100%" : "0%",
                      background:
                        "linear-gradient(90deg, #7EC8E3 0%, #F5A623 100%)",
                    }}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center">
                <AdminButton />
                <UserProfileMenu />
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-slate-300 hover:text-white hover:bg-white/10"
              >
                <Link to="/login" className="flex items-center gap-1">
                  <LogIn size={16} />
                  <span>Iniciar Sesión</span>
                </Link>
              </Button>
            )}

            <Button
              asChild
              className="btn-golden text-white font-semibold border-0 transition-all duration-300"
              style={{
                background: "linear-gradient(90deg, #F5A623 0%, #e8920f 100%)",
              }}
            >
              <Link to="/contact">Contáctanos</Link>
            </Button>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center space-x-2">
            {isAuthenticated && (
              <>
                <AdminButton />
                <UserProfileMenu />
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="text-white hover:bg-white/10"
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
                    style={{ color: isActive ? "#7EC8E3" : "#cbd5e1" }}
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
                    className="w-full flex justify-center items-center gap-1 border-white/20 text-white hover:bg-white/10"
                  >
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <LogIn size={18} />
                      <span>Iniciar Sesión</span>
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="w-full flex justify-center items-center gap-1 border-white/20 text-white hover:bg-white/10"
                    variant="outline"
                  >
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                      <UserPlus size={18} />
                      <span>Registrarse</span>
                    </Link>
                  </Button>
                </>
              )}

              <Button
                asChild
                className="w-full text-white font-semibold border-0"
                style={{
                  background:
                    "linear-gradient(90deg, #F5A623 0%, #e8920f 100%)",
                }}
              >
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
