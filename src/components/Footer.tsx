import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import logoAsset from "@/assets/logo-skillea.png.asset.json";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <img
              src={logoAsset.url}
              alt="Skillea"
              className="h-12 w-auto mb-4"
              style={{ filter: "drop-shadow(0 0 16px rgba(126,200,227,0.35))" }}
            />
            <p className="text-gray-400 mb-4">
              Plataforma de desarrollo profesional para latinoamericanos que buscan competir en el mercado global.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Productos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/academy" className="text-gray-400 hover:text-white transition-colors">
                  Academia
                </Link>
              </li>
              <li>
                <Link to="/asesoria" className="text-gray-400 hover:text-white transition-colors">
                  Asesoría
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="text-gray-400 hover:text-white transition-colors">
                  Nosotros
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
            <p className="text-gray-400 mb-3">Caracas, Venezuela</p>
            <a
              href="https://ve.linkedin.com/company/skilleacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>@skilleacademy</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500">
            &copy; Skillea {new Date().getFullYear()}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
