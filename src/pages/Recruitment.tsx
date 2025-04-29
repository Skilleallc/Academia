
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, Users, Search } from "lucide-react";

const RecruitmentPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Recruitment Services"
        subtitle="Connecting top talent with leading companies. Our recruitment services are designed to benefit both employers and job seekers."
        ctaLink="/contact"
        ctaText="Get Started"
        bgClass="bg-gradient-to-r from-blue-50 to-indigo-50"
      />
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">For Employers</h2>
              <p className="text-gray-700 mb-6">
                Finding the right talent is crucial for your company's success. Our recruitment services are designed to connect you with qualified candidates who match not only your skill requirements but also your company culture.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Access to pre-screened, qualified candidates</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Reduced time-to-hire and recruitment costs</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Specialized recruitment for technical and professional roles</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/contact">Hire Talent</Link>
              </Button>
            </div>
            <div className="order-first md:order-last">
              <img 
                src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1469&q=80" 
                alt="Employer hiring" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80" 
                alt="Job seeker" 
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">For Job Seekers</h2>
              <p className="text-gray-700 mb-6">
                Your career deserves the best opportunities. Our recruitment services help connect you with companies that value your skills and offer growth potential.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Access to exclusive job opportunities not listed elsewhere</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Career guidance and job matching based on your skills and goals</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 rounded-full p-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Interview preparation and feedback to help you succeed</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/contact">Find a Job</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Recruitment Process</h2>
            <p className="text-gray-700 max-w-3xl mx-auto">
              We follow a structured and transparent recruitment process to ensure the best matches between candidates and companies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="transition-all duration-300 hover:shadow-lg animate-fade-up" style={{ animationDelay: '0ms' }}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <Search size={32} className="text-primary" />
                </div>
                <CardTitle>1. Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  We carefully assess both employer needs and candidate qualifications to ensure the right match.
                </p>
              </CardContent>
            </Card>
            
            <Card className="transition-all duration-300 hover:shadow-lg animate-fade-up" style={{ animationDelay: '150ms' }}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <Users size={32} className="text-primary" />
                </div>
                <CardTitle>2. Connection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  We facilitate interviews and discussions between employers and pre-screened candidates.
                </p>
              </CardContent>
            </Card>
            
            <Card className="transition-all duration-300 hover:shadow-lg animate-fade-up" style={{ animationDelay: '300ms' }}>
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center">
                  <BriefcaseBusiness size={32} className="text-primary" />
                </div>
                <CardTitle>3. Placement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-center">
                  We support both parties through the hiring process and provide follow-up to ensure satisfaction.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Transform Your Hiring or Job Search?</h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto mb-10">
            Contact us today to discuss how our recruitment services can help you.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Contact Our Recruitment Team</Link>
          </Button>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default RecruitmentPage;
