
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const About = () => {
  const coreValues = [
    {
      title: "Excelencia",
      description: "Nos comprometemos a brindar servicios de la más alta calidad, superando las expectativas de nuestros clientes y candidatos.",
      icon: "🏆"
    },
    {
      title: "Integridad", 
      description: "Actuamos con transparencia, honestidad y ética en todas nuestras relaciones profesionales y personales.",
      icon: "🤝"
    },
    {
      title: "Innovación",
      description: "Adoptamos las últimas tendencias y tecnologías para ofrecer soluciones vanguardistas en desarrollo profesional.",
      icon: "💡"
    },
    {
      title: "Compromiso",
      description: "Nos dedicamos plenamente al éxito de cada persona que confía en nosotros para transformar su carrera profesional.",
      icon: "🎯"
    }
  ];

  const leaders = [
    {
      name: "Gustavo Mujica",
      profession: "Abogado",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
      description: "Especialista en derecho laboral con más de 15 años de experiencia ayudando a profesionales a navegar el mundo corporativo."
    },
    {
      name: "Daniela Medina", 
      profession: "Psicóloga",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
      description: "Experta en psicología organizacional, se especializa en desarrollo del talento humano y coaching ejecutivo."
    },
    {
      name: "Ricardo Pulgar",
      profession: "Psicólogo", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
      description: "Psicólogo clínico con enfoque en orientación vocacional y desarrollo de habilidades profesionales."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Sobre Nosotros"
        subtitle="Conoce nuestra misión, valores y el equipo que hace posible transformar carreras profesionales"
        ctaLink="/contact"
        ctaText="Contáctanos"
        bgClass="bg-gradient-to-r from-primary/10 to-primary/20"
      />

      {/* Misión y Cultura */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Nuestra Misión
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              En CareerLaunchpad, creemos que cada persona tiene el potencial de alcanzar la excelencia profesional. 
              Nuestra cultura se centra en empoderar a individuos y organizaciones a través de soluciones innovadoras 
              de desarrollo de carrera, reclutamiento especializado y formación de alta calidad.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Nuestra Cultura</h3>
              <p className="text-gray-700 mb-4">
                Fomentamos un ambiente donde la colaboración, el crecimiento continuo y la pasión por ayudar 
                a otros son los pilares fundamentales. Creemos que el éxito profesional no es solo alcanzar 
                objetivos, sino también contribuir al crecimiento de nuestra comunidad.
              </p>
              <p className="text-gray-700">
                Nuestro enfoque humanizado combina la experiencia técnica con la comprensión profunda de las 
                necesidades individuales, creando soluciones personalizadas que generan resultados duraderos.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
                alt="Equipo trabajando colaborativamente"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores Fundamentales */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Nuestros Valores Fundamentales
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Los principios que guían cada decisión y acción en CareerLaunchpad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Liderazgo */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Nuestro Liderazgo
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Conoce a los profesionales que lideran nuestra misión de transformar carreras
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {leaders.map((leader, index) => (
              <div key={index} className="text-center">
                <div className="mb-6">
                  <img 
                    src={leader.image}
                    alt={leader.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{leader.name}</h3>
                <p className="text-primary font-semibold mb-4">{leader.profession}</p>
                <p className="text-gray-700">{leader.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
