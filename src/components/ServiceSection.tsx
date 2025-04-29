
import { BriefcaseBusiness, GraduationCap, Users } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Servicios de Reclutamiento",
    description: "Conectamos talento de alto nivel con empresas líderes. Ayudamos a clientes a encontrar candidatos ideales y a los buscadores de empleo a encontrar sus trabajos soñados.",
    icon: BriefcaseBusiness,
    link: "/recruitment",
    linkText: "Más información",
  },
  {
    title: "Formación para Entrevistas",
    description: "Entrenamiento completo sobre cómo prepararse y destacar en entrevistas de trabajo, incluidas entrevistas simuladas, creación de CV y negociación salarial.",
    icon: Users,
    link: "/training",
    linkText: "Explorar Cursos",
  },
  {
    title: "Academia Profesional",
    description: "Programas intensivos para desarrollar habilidades y mejorar el dominio del inglés, aumentando significativamente tu empleabilidad en el mercado laboral global.",
    icon: GraduationCap,
    link: "/academy",
    linkText: "Unirse a la Academia",
  },
];

const ServiceSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Soluciones integrales para impulsar tu carrera a nuevas alturas a través del reclutamiento, la formación y el desarrollo de habilidades.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
              link={service.link}
              linkText={service.linkText}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
