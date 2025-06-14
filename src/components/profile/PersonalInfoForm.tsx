
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { Save } from "lucide-react";

const personalInfoSchema = z.object({
  username: z.string().min(2, "El nombre de usuario debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().optional(),
  birth_date: z.string().optional(),
  linkedin_url: z.string().url("URL inválida").optional().or(z.literal("")),
  github_url: z.string().url("URL inválida").optional().or(z.literal("")),
});

type PersonalInfoForm = z.infer<typeof personalInfoSchema>;

const PersonalInfoForm = () => {
  const { user, userProfile } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PersonalInfoForm>({
    resolver: zodResolver(personalInfoSchema),
  });

  useEffect(() => {
    if (userProfile && user) {
      reset({
        username: userProfile.username || "",
        email: user.email || "",
        phone: (userProfile as any).phone || "",
        location: (userProfile as any).location || "",
        bio: (userProfile as any).bio || "",
        birth_date: (userProfile as any).birth_date || "",
        linkedin_url: (userProfile as any).linkedin_url || "",
        github_url: (userProfile as any).github_url || "",
      });
    }
  }, [userProfile, user, reset]);

  const onSubmit = async (data: PersonalInfoForm) => {
    if (!user) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          username: data.username,
          phone: data.phone || null,
          location: data.location || null,
          bio: data.bio || null,
          birth_date: data.birth_date || null,
          linkedin_url: data.linkedin_url || null,
          github_url: data.github_url || null,
        })
        .eq("id", user.id);

      if (error) throw error;

      toast({
        title: "Perfil actualizado",
        description: "Tu información personal ha sido actualizada correctamente.",
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      toast({
        title: "Error",
        description: "No se pudo actualizar tu perfil. Intenta nuevamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="username">Nombre de Usuario</Label>
          <Input
            id="username"
            {...register("username")}
            className="shadow-soft focus:shadow-medium transition-all"
          />
          {errors.username && (
            <p className="text-sm text-destructive">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            disabled
            className="bg-slate-50 shadow-soft"
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Teléfono</Label>
          <Input
            id="phone"
            {...register("phone")}
            placeholder="+1 234 567 890"
            className="shadow-soft focus:shadow-medium transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Ubicación</Label>
          <Input
            id="location"
            {...register("location")}
            placeholder="Ciudad, País"
            className="shadow-soft focus:shadow-medium transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="birth_date">Fecha de Nacimiento</Label>
          <Input
            id="birth_date"
            type="date"
            {...register("birth_date")}
            className="shadow-soft focus:shadow-medium transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="linkedin_url">LinkedIn URL</Label>
          <Input
            id="linkedin_url"
            {...register("linkedin_url")}
            placeholder="https://linkedin.com/in/tu-perfil"
            className="shadow-soft focus:shadow-medium transition-all"
          />
          {errors.linkedin_url && (
            <p className="text-sm text-destructive">{errors.linkedin_url.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="github_url">GitHub URL</Label>
          <Input
            id="github_url"
            {...register("github_url")}
            placeholder="https://github.com/tu-usuario"
            className="shadow-soft focus:shadow-medium transition-all"
          />
          {errors.github_url && (
            <p className="text-sm text-destructive">{errors.github_url.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Biografía</Label>
        <Textarea
          id="bio"
          {...register("bio")}
          placeholder="Cuéntanos sobre ti..."
          rows={4}
          className="shadow-soft focus:shadow-medium transition-all"
        />
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full md:w-auto bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-medium hover:shadow-strong transition-all duration-300"
      >
        <Save className="h-4 w-4 mr-2" />
        {isLoading ? "Guardando..." : "Guardar Cambios"}
      </Button>
    </form>
  );
};

export default PersonalInfoForm;
