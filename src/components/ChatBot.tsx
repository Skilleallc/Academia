
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type ChatMessage = {
  id: string;
  text: string;
  isBot: boolean;
  options?: Array<{
    text: string;
    action: 'message' | 'link';
    value: string;
  }>;
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: '¡Hola! Soy tu asistente virtual de CareerLaunchpad. ¿En qué puedo ayudarte hoy?',
      isBot: true,
      options: [
        { text: 'Servicios de Reclutamiento', action: 'message', value: 'recruitment' },
        { text: 'Formación y Capacitación', action: 'message', value: 'training' },
        { text: 'Información de Precios', action: 'message', value: 'pricing' },
        { text: 'Contactar con Nosotros', action: 'link', value: '/contact' }
      ]
    }
  ]);

  const predefinedResponses = {
    recruitment: {
      text: 'Nuestros servicios de reclutamiento incluyen:\n\n• Búsqueda especializada de talento\n• Evaluación técnica de candidatos\n• Entrevistas estructuradas\n• Seguimiento post-contratación\n\n¿Te gustaría conocer más detalles o ver nuestras ofertas actuales?',
      options: [
        { text: 'Ver Ofertas de Trabajo', action: 'link', value: '/recruitment' },
        { text: 'Más sobre el Proceso', action: 'message', value: 'recruitment_process' },
        { text: 'Volver al Menú Principal', action: 'message', value: 'main_menu' }
      ]
    },
    training: {
      text: 'Nuestros programas de formación incluyen:\n\n• Preparación para entrevistas\n• Desarrollo de habilidades técnicas\n• Coaching profesional\n• Certificaciones especializadas\n\n¿Qué área te interesa más?',
      options: [
        { text: 'Ver Cursos Disponibles', action: 'link', value: '/training' },
        { text: 'Academia Online', action: 'link', value: '/academy' },
        { text: 'Precios de Formación', action: 'message', value: 'training_pricing' },
        { text: 'Volver al Menú Principal', action: 'message', value: 'main_menu' }
      ]
    },
    pricing: {
      text: 'Nuestros planes de precios son flexibles:\n\n• Plan Básico: Acceso a recursos fundamentales\n• Plan Premium: Incluye cursos avanzados y mentoring\n• Plan Empresarial: Soluciones personalizadas\n\n¿Te gustaría ver los detalles de cada plan?',
      options: [
        { text: 'Ver Planes Detallados', action: 'link', value: '/checkout' },
        { text: 'Solicitar Cotización', action: 'link', value: '/contact' },
        { text: 'Volver al Menú Principal', action: 'message', value: 'main_menu' }
      ]
    },
    recruitment_process: {
      text: 'Nuestro proceso de reclutamiento sigue estos pasos:\n\n1. Análisis de necesidades del cliente\n2. Búsqueda activa de candidatos\n3. Evaluación técnica y cultural\n4. Presentación de candidatos finalistas\n5. Acompañamiento durante la selección\n\n¿Necesitas ayuda con algún paso específico?',
      options: [
        { text: 'Solicitar Servicio', action: 'link', value: '/contact' },
        { text: 'Ver Casos de Éxito', action: 'link', value: '/about' },
        { text: 'Volver al Menú Principal', action: 'message', value: 'main_menu' }
      ]
    },
    training_pricing: {
      text: 'Precios de nuestros programas de formación:\n\n• Cursos individuales: Desde $99\n• Paquetes de certificación: $299-$599\n• Coaching personalizado: $150/hora\n• Acceso premium anual: $499\n\n¿Te interesa algún programa específico?',
      options: [
        { text: 'Ver Catálogo Completo', action: 'link', value: '/study-catalog' },
        { text: 'Solicitar Descuento', action: 'link', value: '/contact' },
        { text: 'Volver al Menú Principal', action: 'message', value: 'main_menu' }
      ]
    },
    main_menu: {
      text: '¿En qué más puedo ayudarte?',
      options: [
        { text: 'Servicios de Reclutamiento', action: 'message', value: 'recruitment' },
        { text: 'Formación y Capacitación', action: 'message', value: 'training' },
        { text: 'Información de Precios', action: 'message', value: 'pricing' },
        { text: 'Contactar con Nosotros', action: 'link', value: '/contact' }
      ]
    }
  };

  const handleOptionClick = (option: { text: string; action: 'message' | 'link'; value: string }) => {
    if (option.action === 'link') {
      // For links, we'll let the Link component handle the navigation
      return;
    }

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: option.text,
      isBot: false
    };

    // Get bot response
    const response = predefinedResponses[option.value as keyof typeof predefinedResponses];
    const botMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      text: response?.text || 'Lo siento, no tengo información sobre eso. ¿Puedo ayudarte con algo más?',
      isBot: true,
      options: response?.options || [
        { text: 'Volver al Menú Principal', action: 'message', value: 'main_menu' }
      ]
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
  };

  const resetChat = () => {
    setMessages([
      {
        id: '1',
        text: '¡Hola! Soy tu asistente virtual de CareerLaunchpad. ¿En qué puedo ayudarte hoy?',
        isBot: true,
        options: [
          { text: 'Servicios de Reclutamiento', action: 'message', value: 'recruitment' },
          { text: 'Formación y Capacitación', action: 'message', value: 'training' },
          { text: 'Información de Precios', action: 'message', value: 'pricing' },
          { text: 'Contactar con Nosotros', action: 'link', value: '/contact' }
        ]
      }
    ]);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg z-50"
        size="icon"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 h-96 shadow-xl z-40 flex flex-col">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center justify-between">
              Asistente CareerLaunchpad
              <Button
                variant="ghost"
                size="sm"
                onClick={resetChat}
                className="text-xs"
              >
                Reiniciar
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-4 pt-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      message.isBot
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Options */}
            {messages.length > 0 && messages[messages.length - 1].options && (
              <div className="space-y-2">
                {messages[messages.length - 1].options!.map((option, index) => (
                  option.action === 'link' ? (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full justify-between text-left"
                      asChild
                    >
                      <Link to={option.value}>
                        {option.text}
                        <ArrowRight size={16} />
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full justify-between text-left"
                      onClick={() => handleOptionClick(option)}
                    >
                      {option.text}
                      <ArrowRight size={16} />
                    </Button>
                  )
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default ChatBot;
