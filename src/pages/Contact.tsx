import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const inputDarkStyle = {
  background: "rgba(255,255,255,0.05)",
  borderColor: "rgba(255,255,255,0.1)",
  color: "#ffffff",
} as React.CSSProperties;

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
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos requeridos.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "¡Mensaje enviado!",
      description: "Nos pondremos en contacto contigo pronto.",
    });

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
      url: "https://facebook.com/skillea",
    },
    {
      name: "Instagram", 
      icon: Instagram,
      url: "https://instagram.com/skillea",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/company/skillea",
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com/skillea",
    }
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#070b14" }}>
      <Navbar />
      
      {/* Hero */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "linear-gradient(180deg, #0d1117 0%, #070b14 100%)" }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Contáctanos
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed" style={{ color: "#94a3b8" }}>
            Estamos aquí para ayudarte a impulsar tu carrera profesional. Ponte en contacto con nosotros.
          </p>
        </div>
      </section>

      <section className="py-24" style={{ background: "#0d1117" }}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-white">
                Información de Contacto
              </h2>
              
              <div className="space-y-8">
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <h3 className="text-xl font-semibold mb-3 text-white">Dirección</h3>
                  <p className="leading-relaxed" style={{ color: "#94a3b8" }}>
                    Caracas, Venezuela
                  </p>
                </div>
                
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <h3 className="text-xl font-semibold mb-3 text-white">Contacto</h3>
                  <p className="leading-relaxed" style={{ color: "#94a3b8" }}>
                    Email: info@skillea.com<br />
                    Teléfono: +58 123 456 789
                  </p>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-semibold mb-6 text-white">Síguenos en Redes Sociales</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-2xl transition-all duration-300 hover:scale-110"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#94a3b8",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.color = "#ffffff";
                          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                        }}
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
            <Card
              className="border-0"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl text-white">Envíanos un Mensaje</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="font-medium" style={{ color: "#94a3b8" }}>Nombre *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-2 rounded-xl focus-visible:ring-[rgba(245,166,35,0.5)]"
                      style={inputDarkStyle}
                      placeholder="Tu nombre"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="font-medium" style={{ color: "#94a3b8" }}>Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-2 rounded-xl focus-visible:ring-[rgba(245,166,35,0.5)]"
                      style={inputDarkStyle}
                      placeholder="tu@email.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="font-medium" style={{ color: "#94a3b8" }}>Teléfono</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-2 rounded-xl focus-visible:ring-[rgba(245,166,35,0.5)]"
                      style={inputDarkStyle}
                      placeholder="+58 123 456 789"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="font-medium" style={{ color: "#94a3b8" }}>Mensaje *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="mt-2 rounded-xl focus-visible:ring-[rgba(245,166,35,0.5)]"
                      style={inputDarkStyle}
                      placeholder="¿En qué podemos ayudarte?"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full text-white font-semibold border-0 transition-all duration-300 hover:scale-105 py-6 text-lg rounded-xl"
                    style={{
                      background: "linear-gradient(90deg, #F5A623 0%, #e8920f 100%)",
                    }}
                  >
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
