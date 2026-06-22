import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import logoSrc from "@/assets/logo-skillea.png";

const Footer = () => {
  return (
    <footer
      className="pt-16 pb-8"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-light)",
        color: "var(--text-secondary)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img src={logoSrc} alt="Skillea" className="h-12 w-auto mb-4" />
            <p style={{ color: "var(--text-secondary)" }} className="mb-4">
              Plataforma de desarrollo profesional para latinoamericanos que buscan competir en el mercado global.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              Productos
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/academy" className="transition-colors hover:text-foreground" style={{ color: "var(--text-secondary)" }}>
                  Academia
                </Link>
              </li>
              <li>
                <Link to="/asesoria" className="transition-colors hover:text-foreground" style={{ color: "var(--text-secondary)" }}>
                  Asesoría
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              Empresa
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="transition-colors hover:text-foreground" style={{ color: "var(--text-secondary)" }}>
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="transition-colors hover:text-foreground" style={{ color: "var(--text-secondary)" }}>
                  Nosotros
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              Síguenos
            </h4>
            <p className="mb-3" style={{ color: "var(--text-secondary)" }}>Caracas, Venezuela</p>
            <a
              href="https://ve.linkedin.com/company/skilleacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              style={{ color: "var(--text-secondary)" }}
            >
              <Linkedin className="w-4 h-4" />
              <span>@skilleacademy</span>
            </a>
          </div>
        </div>

        <div className="pt-8" style={{ borderTop: "1px solid var(--border-light)" }}>
          <p className="text-center" style={{ color: "var(--text-tertiary)" }}>
            &copy; Skillea {new Date().getFullYear()}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
