
import { BriefcaseBusiness, GraduationCap, Users } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Recruitment Services",
    description: "Connecting top talent with leading companies. We help both clients find the perfect candidates and job seekers find their dream roles.",
    icon: BriefcaseBusiness,
    link: "/recruitment",
    linkText: "Learn More",
  },
  {
    title: "Interview Training",
    description: "Comprehensive training on how to prepare for and excel in job interviews, including mock interviews, resume building, and salary negotiation.",
    icon: Users,
    link: "/training",
    linkText: "Explore Courses",
  },
  {
    title: "Career Academy",
    description: "Intensive programs to build skills and improve English proficiency, significantly enhancing your employability in the global job market.",
    icon: GraduationCap,
    link: "/academy",
    linkText: "Join Academy",
  },
];

const ServiceSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions to launch your career to new heights through recruitment, training, and skill development.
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
