
import { useState } from "react";
import { MessageCircle, X, Send, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Message = {
  id: number;
  text: string;
  isBot: boolean;
  options?: { text: string; action: "link" | "message"; value: string; }[];
};

type PredefinedResponse = {
  text: string;
  options: { text: string; action: "link" | "message"; value: string; }[];
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "¡Hola! Soy tu asistente virtual de CareerLaunchpad. ¿En qué puedo ayudarte hoy?",
      isBot: true,
      options: [
        { text: "Servicios de Reclutamiento", action: "message", value: "reclutamiento" },
        { text: "Servicios de Formación", action: "message", value: "formacion" },
        { text: "Precios y Planes", action: "message", value: "precios" },
        { text: "Contacto", action: "link", value: "/contact" }
      ]
    }
  ]);

  const predefinedResponses: Record<string, PredefinedResponse> = {
    reclutamiento: {
      text: "Ofrecemos servicios completos de reclutamiento para ayudar a las empresas a encontrar el talento perfecto. Nuestros servicios incluyen búsqueda de candidatos, evaluación de perfiles y proceso de selección.",
      options: [
        { text: "Ver más sobre Reclutamiento", action: "link", value: "/recruitment" },
        { text: "Contactar para más info", action: "link", value: "/contact" },
        { text: "Volver al menú principal", action: "message", value: "inicio" }
      ]
    },
    formacion: {
      text: "Proporcionamos programas de formación profesional para mejorar las habilidades de los candidatos y empleados. Incluye preparación para entrevistas, desarrollo de habilidades técnicas y soft skills.",
      options: [
        { text: "Ver Programas de Formación", action: "link", value: "/training" },
        { text: "Ver Material de Estudio", action: "link", value: "/study-catalog" },
        { text: "Contactar para más info", action: "link", value: "/contact" },
        { text: "Volver al menú principal", action: "message", value: "inicio" }
      ]
    },
    precios: {
      text: "Ofrecemos diferentes planes adaptados a tus necesidades: Plan Estándar (básico), Plan Premium (acceso completo) y servicios personalizados para empresas.",
      options: [
        { text: "Ver detalles de precios", action: "link", value: "/contact" },
        { text: "Contactar para cotización", action: "link", value: "/contact" },
        { text: "Volver al menú principal", action: "message", value: "inicio" }
      ]
    },
    inicio: {
      text: "¿En qué más puedo ayudarte?",
      options: [
        { text: "Servicios de Reclutamiento", action: "message", value: "reclutamiento" },
        { text: "Servicios de Formación", action: "message", value: "formacion" },
        { text: "Precios y Planes", action: "message", value: "precios" },
        { text: "Contacto", action: "link", value: "/contact" }
      ]
    }
  };

  const handleOptionClick = (action: "link" | "message", value: string) => {
    if (action === "link") {
      window.location.href = value;
    } else if (action === "message") {
      const response = predefinedResponses[value];
      if (response) {
        const newMessage: Message = {
          id: messages.length + 1,
          text: response.text,
          isBot: true,
          options: response.options
        };
        setMessages(prev => [...prev, newMessage]);
      }
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        text: "¡Hola! Soy tu asistente virtual de CareerLaunchpad. ¿En qué puedo ayudarte hoy?",
        isBot: true,
        options: [
          { text: "Servicios de Reclutamiento", action: "message", value: "reclutamiento" },
          { text: "Servicios de Formación", action: "message", value: "formacion" },
          { text: "Precios y Planes", action: "message", value: "precios" },
          { text: "Contacto", action: "link", value: "/contact" }
        ]
      }
    ]);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 z-50 rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-4 right-4 z-50 w-80 h-96 shadow-xl">
          <CardHeader className="pb-2 bg-primary text-white rounded-t-lg">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm">Asistente Virtual</CardTitle>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={resetChat}
                  className="h-6 w-6 text-white hover:bg-white/10"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="h-6 w-6 text-white hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0 h-full flex flex-col">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div
                    className={`p-2 rounded-lg text-sm ${
                      message.isBot
                        ? "bg-gray-100 text-gray-800"
                        : "bg-primary text-white ml-8"
                    }`}
                  >
                    {message.text}
                  </div>
                  
                  {/* Options */}
                  {message.options && (
                    <div className="space-y-1">
                      {message.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleOptionClick(option.action, option.value)}
                          className="block w-full text-left p-2 text-xs bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors"
                        >
                          {option.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default ChatBot;
