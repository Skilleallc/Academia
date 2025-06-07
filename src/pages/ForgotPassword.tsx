
import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

const formSchema = z.object({
  email: z.string().email("Ingresa un correo electrónico válido")
});

type FormValues = z.infer<typeof formSchema>;

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { resetPassword } = useAuth();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: ""
    }
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    try {
      const { error } = await resetPassword(data.email);
      
      if (error) {
        console.error("Reset password error:", error);
        toast.error("Error al enviar el correo de recuperación: " + error.message);
      } else {
        setEmailSent(true);
        toast.success("¡Correo de recuperación enviado! Revisa tu bandeja de entrada.");
      }
    } catch (error) {
      console.error("Unexpected error:", error);
      toast.error("Error inesperado al enviar el correo de recuperación");
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Correo Enviado</h1>
          <p className="text-muted-foreground mb-6">
            Te hemos enviado un enlace para restablecer tu contraseña a tu correo electrónico.
            Revisa tu bandeja de entrada y sigue las instrucciones.
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            ¿No recibiste el correo? Revisa tu carpeta de spam o intenta nuevamente.
          </p>
          <div className="space-y-3">
            <Button 
              onClick={() => setEmailSent(false)}
              variant="outline" 
              className="w-full"
            >
              Enviar otro correo
            </Button>
            <Link to="/login">
              <Button variant="ghost" className="w-full">
                Volver al inicio de sesión
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
        <div className="mb-6">
          <Link to="/login">
            <Button variant="ghost" size="sm" className="flex items-center mb-4">
              <ArrowLeft size={16} className="mr-1" /> Volver al inicio de sesión
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Recuperar Contraseña</h1>
          <p className="text-muted-foreground mt-2">
            Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña
          </p>
        </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="nombre@ejemplo.com" 
                      type="email"
                      autoComplete="email"
                      disabled={isLoading}
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Enviando...</span>
              ) : (
                <>
                  <Mail size={18} className="mr-2" />
                  <span>Enviar Correo de Recuperación</span>
                </>
              )}
            </Button>
          </form>
        </Form>

        <div className="mt-6 text-center">
          <p>
            ¿Recordaste tu contraseña?{" "}
            <Link to="/login" className="text-primary hover:underline font-medium">
              Iniciar Sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
