
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Book, BookOpen, GraduationCap, School } from "lucide-react";

const AcademyPage = () => {
  const programs = [
    {
      title: "Professional English",
      description: "Intensive English language training focusing on business and professional communication.",
      duration: "12 weeks",
      icon: Book,
      features: [
        "Business vocabulary and terminology",
        "Email and professional writing",
        "Presentation and public speaking",
        "Job interview language skills"
      ]
    },
    {
      title: "Technical Skills Development",
      description: "Develop in-demand technical skills that make you more attractive to employers.",
      duration: "16 weeks",
      icon: GraduationCap,
      features: [
        "Programming fundamentals",
        "Data analysis basics",
        "Digital marketing skills",
        "Project management methodologies"
      ]
    },
    {
      title: "Career Readiness Program",
      description: "Comprehensive preparation for entering or advancing in the professional world.",
      duration: "8 weeks",
      icon: School,
      features: [
        "Resume and portfolio building",
        "Professional networking",
        "Career planning and goal setting",
        "Work culture and professional etiquette"
      ]
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Career Academy"
        subtitle="Intensive programs to build skills and improve English proficiency, significantly enhancing your employability in the global job market."
        ctaLink="/contact"
        ctaText="Apply Now"
        bgClass="bg-gradient-to-r from-green-50 to-blue-50"
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Transform Your Career Prospects</h2>
              <p className="text-gray-700 mb-6">
                Our Career Academy offers intensive training programs designed to develop crucial skills that employers are looking for, with a special focus on English language proficiency and professional communication.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Expert instructors with industry experience</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Small class sizes for personalized attention</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Practical, hands-on learning with real-world applications</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Job placement assistance upon completion</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/contact">Learn More About Our Academy</Link>
              </Button>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Academy training" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Academy Programs</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Comprehensive programs designed to build the skills you need for career success.
            </p>
          </div>
          
          <Tabs defaultValue="program1" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="program1">Professional English</TabsTrigger>
              <TabsTrigger value="program2">Technical Skills</TabsTrigger>
              <TabsTrigger value="program3">Career Readiness</TabsTrigger>
            </TabsList>
            
            {programs.map((program, index) => (
              <TabsContent key={index} value={`program${index + 1}`} className="animate-fade-in">
                <Card>
                  <CardHeader>
                    <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                      <program.icon size={24} className="text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{program.title}</CardTitle>
                    <CardDescription>Duration: {program.duration}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-6">{program.description}</p>
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Program Features:</h4>
                      <ul className="space-y-2">
                        {program.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button asChild>
                      <Link to="/contact">Apply for this Program</Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80" 
                alt="Study path" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Learning Approach</h2>
              <p className="text-gray-700 mb-6">
                We believe in practical, results-oriented learning that prepares you for real-world success. Our methodology combines:
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <BookOpen className="mr-2 h-5 w-5 text-primary" />
                    Structured Learning
                  </h3>
                  <p className="text-gray-700">
                    Carefully designed curriculum that builds skills progressively, with clear learning objectives and outcomes.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <GraduationCap className="mr-2 h-5 w-5 text-primary" />
                    Practical Application
                  </h3>
                  <p className="text-gray-700">
                    Hands-on projects and exercises that apply concepts to real-world scenarios and challenges.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <Users className="mr-2 h-5 w-5 text-primary" />
                    Collaborative Learning
                  </h3>
                  <p className="text-gray-700">
                    Group work and peer learning that develops teamwork skills and builds professional networks.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2 flex items-center">
                    <School className="mr-2 h-5 w-5 text-primary" />
                    Personalized Feedback
                  </h3>
                  <p className="text-gray-700">
                    Regular assessments and personalized feedback to track progress and focus on areas for improvement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Elevate Your Skills?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Apply to our Career Academy today and transform your professional prospects.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Start Your Application</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default AcademyPage;
