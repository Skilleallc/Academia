import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import logoSrc from "@/assets/logo-skillea.png";

const Footer = () => {
  return (
    <footer className="footer-dark pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img src={logoSrc} alt="Skillea" className="h-12 w-auto mb-4" />
            <p className="mb-4">
              Plataforma de desarrollo profesional para latinoamericanos que buscan competir en el mercado global.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2">
              <li><Link to="/servicios">Formación personalizada</Link></li>
              <li><Link to="/academy">Academia online</Link></li>
              <li><Link to="/staffing">Staffing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li><Link to="/sobre-nosotros">Sobre Nosotros</Link></li>
              <li><Link to="/contact">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
            <p className="mb-3">Caracas, Venezuela</p>
            <a
              href="https://ve.linkedin.com/company/skilleacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Linkedin className="w-4 h-4" />
              <span>@skilleacademy</span>
            </a>
          </div>
        </div>

        <div className="pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <p className="text-center footer-muted">
            &copy; Skillea {new Date().getFullYear()}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
