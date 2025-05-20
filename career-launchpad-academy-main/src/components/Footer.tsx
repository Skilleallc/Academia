
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">CareerLaunchpad</h3>
            <p className="text-gray-400 mb-4">
              Ayudando a profesionales a alcanzar su máximo potencial a través del reclutamiento, formación y desarrollo de habilidades.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/recruitment" className="text-gray-400 hover:text-white transition-colors">
                  Reclutamiento
                </Link>
              </li>
              <li>
                <Link to="/training" className="text-gray-400 hover:text-white transition-colors">
                  Formación para Entrevistas
                </Link>
              </li>
              <li>
                <Link to="/academy" className="text-gray-400 hover:text-white transition-colors">
                  Academia Profesional
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Términos de Servicio
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contáctanos</h4>
            <address className="text-gray-400 not-italic">
              <p className="mb-2">123 Calle Carrera</p>
              <p className="mb-2">Madrid, España 28001</p>
              <p className="mb-2">Email: info@careerlaunchpad.com</p>
              <p>Teléfono: +34 123 456 789</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500">
            &copy; {currentYear} CareerLaunchpad. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
