import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ShoppingCart, CreditCard, Lock } from "lucide-react";

const Checkout = () => {
  const navigate = useNavigate();
  const { user, userProfile, updateUserStatus } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  
  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulamos procesamiento de pago
    setTimeout(async () => {
      // En una app real, aquí se conectaría con una pasarela de pago como Stripe
      await updateUserStatus("premium");
      toast.success("¡Pago procesado correctamente! Ahora tienes acceso Premium.");
      navigate("/training-materials");
      setIsProcessing(false);
    }, 2000);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-grow container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Finalizar Compra</h1>
            <p className="text-muted-foreground mt-1">Completa tu información para acceder al contenido premium</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Formulario de pago */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit}>
                <Card className="mb-6">
                  <CardContent className="pt-6">
                    <h2 className="text-xl font-semibold mb-4">Información Personal</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre</Label>
                        <Input 
                          id="name" 
                          placeholder="Tu nombre" 
                          defaultValue={userProfile?.username || ''}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="tu@email.com" 
                          defaultValue={user?.email || ''}
                          disabled
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="mb-6">
                  <CardContent className="pt-6">
                    <h2 className="text-xl font-semibold mb-4">Método de Pago</h2>
                    
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mb-4">
                      <div className="flex items-center space-x-2 border rounded-md p-4 cursor-pointer hover:border-primary transition-colors" onClick={() => setPaymentMethod("card")}>
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex-grow cursor-pointer">
                          <div className="flex items-center">
                            <CreditCard className="mr-2" size={20} />
                            <span>Tarjeta de Crédito/Débito</span>
                          </div>
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2 border rounded-md p-4 mt-2 cursor-pointer hover:border-primary transition-colors" onClick={() => setPaymentMethod("paypal")}>
                        <RadioGroupItem value="paypal" id="paypal" />
                        <Label htmlFor="paypal" className="flex-grow cursor-pointer">
                          <div className="flex items-center">
                            <span className="font-bold text-blue-700">Pay</span>
                            <span className="font-bold text-blue-500">Pal</span>
                          </div>
                        </Label>
                      </div>
                    </RadioGroup>
                    
                    {paymentMethod === "card" && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="card-number">Número de Tarjeta</Label>
                          <Input id="card-number" placeholder="0000 0000 0000 0000" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Fecha de Expiración</Label>
                            <Input id="expiry" placeholder="MM/AA" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvc">Código de Seguridad (CVV)</Label>
                            <Input id="cvc" placeholder="123" required />
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {paymentMethod === "paypal" && (
                      <div className="bg-gray-50 p-4 rounded-md text-center">
                        <p className="text-sm text-gray-600 mb-2">
                          Serás redirigido a PayPal para completar tu pago de forma segura.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                <div className="flex justify-between items-center">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => navigate(-1)}
                    disabled={isProcessing}
                  >
                    Volver
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={isProcessing}
                    className="min-w-[180px]"
                  >
                    {isProcessing ? (
                      <span>Procesando...</span>
                    ) : (
                      <>
                        <Lock className="mr-2 h-4 w-4" />
                        Pagar Ahora
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
            
            {/* Resumen del pedido */}
            <div>
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Plan Premium</span>
                      <span>$29.99</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>$29.99</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 bg-gray-50 p-4 rounded-md">
                    <h3 className="font-semibold mb-2">Este plan incluye:</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <div className="bg-green-500 rounded-full p-1 mr-2">
                          <svg className="w-3 h-3 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                          </svg>
                        </div>
                        Acceso a todos los niveles de formación
                      </li>
                      <li className="flex items-center">
                        <div className="bg-green-500 rounded-full p-1 mr-2">
                          <svg className="w-3 h-3 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                          </svg>
                        </div>
                        Material formativo exclusivo
                      </li>
                      <li className="flex items-center">
                        <div className="bg-green-500 rounded-full p-1 mr-2">
                          <svg className="w-3 h-3 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path>
                          </svg>
                        </div>
                        Certificados de finalización
                      </li>
                    </ul>
                  </div>
                  
                  <div className="mt-6 bg-blue-50 p-4 rounded-md text-blue-800 text-sm flex items-start">
                    <Lock className="mr-2 h-4 w-4 shrink-0 mt-0.5" />
                    <p>
                      Tus datos de pago están protegidos con encriptación SSL de 256 bits. No almacenamos información de tu tarjeta.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Checkout;
