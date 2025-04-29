
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Book, Pencil, Users } from "lucide-react";

const TrainingPage = () => {
  const courses = [
    {
      title: "Interview Mastery",
      description: "Learn techniques to excel in job interviews, including preparation strategies, question handling, and follow-up.",
      duration: "4 weeks",
      icon: Users,
      level: "All levels",
    },
    {
      title: "Resume Building Workshop",
      description: "Create a standout resume that highlights your skills and experiences in the most effective way.",
      duration: "2 weeks",
      icon: Pencil,
      level: "Beginner to Intermediate",
    },
    {
      title: "Salary Negotiation Skills",
      description: "Develop the confidence and techniques to negotiate your compensation package effectively.",
      duration: "3 weeks",
      icon: Book,
      level: "Intermediate to Advanced",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Interview Training Programs"
        subtitle="Comprehensive training to help you prepare for and excel in job interviews, boosting your chances of landing your dream role."
        ctaLink="/contact"
        ctaText="Enroll Now"
        bgClass="bg-gradient-to-r from-blue-50 to-green-50"
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Interview Training Matters</h2>
              <p className="text-gray-700 mb-6">
                Even the most qualified candidates can struggle to secure jobs if they don't perform well in interviews. Our training programs equip you with the skills and confidence to showcase your abilities effectively.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Learn to communicate your value effectively</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Practice through mock interviews with industry experts</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Receive personalized feedback and improvement strategies</p>
                </div>
              </div>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Interview training" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Training Courses</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Comprehensive courses designed to prepare you for every aspect of the job interview process.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <Card key={index} className="transition-all duration-300 hover:shadow-lg animate-fade-up h-full" style={{ animationDelay: `${index * 150}ms` }}>
                <CardHeader>
                  <div className="mb-4 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center">
                    <course.icon size={24} className="text-primary" />
                  </div>
                  <CardTitle>{course.title}</CardTitle>
                  <CardDescription>
                    Duration: {course.duration} | Level: {course.level}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-6">{course.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/contact">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
              <img 
                src="https://images.unsplash.com/photo-1552581234-26160f608093?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80" 
                alt="Training methodology" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Training Methodology</h2>
              <p className="text-gray-700 mb-6">
                We combine theoretical knowledge with practical experience to ensure you're fully prepared for real-world interviews.
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl mb-2">Learn</h3>
                  <p className="text-gray-700">
                    Study interview techniques, common questions, and industry-specific preparation through our comprehensive materials.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Practice</h3>
                  <p className="text-gray-700">
                    Participate in mock interviews with industry professionals who provide realistic interview experiences.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Review</h3>
                  <p className="text-gray-700">
                    Receive detailed feedback and personalized improvement plans to enhance your performance.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Master</h3>
                  <p className="text-gray-700">
                    Apply what you've learned through continued practice until interview excellence becomes second nature.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Ace Your Next Interview?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Enroll in our training programs and boost your confidence and interview performance.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Enroll Today</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default TrainingPage;
