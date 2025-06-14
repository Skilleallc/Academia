
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos requeridos.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the data to your backend
    console.log("Contact form submitted:", formData);
    
    toast({
      title: "¡Mensaje enviado!",
      description: "Nos pondremos en contacto contigo pronto.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://facebook.com/careerlaunchpad",
      color: "text-blue-600 hover:text-blue-700"
    },
    {
      name: "Instagram", 
      icon: Instagram,
      url: "https://instagram.com/careerlaunchpad",
      color: "text-pink-600 hover:text-pink-700"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/company/careerlaunchpad",
      color: "text-blue-700 hover:text-blue-800"
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com/careerlaunchpad",
      color: "text-blue-500 hover:text-blue-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <Hero
        title="Contáctanos"
        subtitle="Estamos aquí para ayudarte a impulsar tu carrera profesional. Ponte en contacto con nosotros."
        ctaLink="/about"
        ctaText="Conoce más sobre nosotros"
        bgClass="gradient-bg-primary"
      />

      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-slate-800">
                Información de Contacto
              </h2>
              
              <div className="space-y-8">
                <div className="p-6 bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-soft border border-slate-100">
                  <h3 className="text-xl font-semibold mb-3 text-slate-800">Dirección</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Caracas, Venezuela
                  </p>
                </div>
                
                <div className="p-6 bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-soft border border-slate-100">
                  <h3 className="text-xl font-semibold mb-3 text-slate-800">Contacto</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Email: info@careerlaunchpad.com<br />
                    Teléfono: +58 123 456 789
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-semibold mb-6 text-slate-800">Síguenos en Redes Sociales</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-4 rounded-2xl bg-white shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-110 border border-slate-100 ${social.color}`}
                        aria-label={`Síguenos en ${social.name}`}
                      >
                        <IconComponent size={24} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="shadow-strong border-0 bg-gradient-to-br from-white to-slate-50">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl text-slate-800">Envíanos un Mensaje</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-slate-700 font-medium">Nombre *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-2 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-slate-700 font-medium">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-2 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="text-slate-700 font-medium">Teléfono</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-2 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-slate-700 font-medium">Mensaje *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="mt-2 border-slate-200 focus:border-primary focus:ring-primary/20 rounded-xl"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105 py-6 text-lg font-semibold rounded-xl">
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
