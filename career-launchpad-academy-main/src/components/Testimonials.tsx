
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sara Jiménez",
    position: "Desarrolladora de Software",
    company: "TechCorp",
    testimonial: "Gracias al programa de Academia de CareerLaunchpad, mejoré mis habilidades de programación y mi nivel de inglés, lo que me ayudó a conseguir mi trabajo ideal en una empresa tecnológica líder.",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    name: "Miguel Rodríguez",
    position: "Gerente de Marketing",
    company: "Global Brands",
    testimonial: "La formación para entrevistas fue invaluable. Aprendí exactamente lo que los empleadores buscan y cómo presentarme con confianza. ¡Recibí tres ofertas de trabajo después de completar el curso!",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    name: "Elena Chen",
    position: "Directora de RR.HH.",
    company: "Innovate Inc",
    testimonial: "Como empleadora, he encontrado candidatos excepcionales a través del servicio de reclutamiento de CareerLaunchpad. Los graduados de su academia están particularmente bien preparados y tienen habilidades profesionales destacadas.",
    image: "https://randomuser.me/api/portraits/women/56.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Historias de Éxito</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conoce a personas que transformaron sus carreras con nuestros servicios.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="h-full shadow-md animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-20 h-20 rounded-full mb-4 border-2 border-primary"
                  />
                  <blockquote className="text-gray-700 mb-4 italic">
                    "{testimonial.testimonial}"
                  </blockquote>
                  <div className="mt-auto">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.position}, {testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
