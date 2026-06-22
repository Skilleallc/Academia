import { Link } from "react-router-dom";
import { Wrench, ArrowLeft, Mail } from "lucide-react";
import SEO from "@/components/SEO";

const SignupClosed = () => {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-16"
      style={{ background: "var(--bg-secondary)" }}
    >
      <SEO
        title="Registro próximamente | Skillea"
        description="Estamos preparando el ingreso a Skillea. Vuelve pronto."
        path="/signup"
      />

      <div className="max-w-lg w-full">
        <div
          className="relative rounded-2xl p-8 md:p-10 text-center overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(126,200,227,0.06) 0%, rgba(255,255,255,0.02) 100%)",
            border: "1px solid var(--border-light)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
          }}
        >
          <div
            className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-30"
            style={{ background: "var(--blue-primary)" }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full blur-3xl opacity-20"
            style={{ background: "var(--amber-primary)" }}
          />

          <div className="relative">
            <div
              className="w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, rgba(245,166,35,0.15) 0%, rgba(126,200,227,0.15) 100%)",
                border: "1px solid rgba(245,166,35,0.3)",
              }}
            >
              <Wrench className="w-7 h-7" style={{ color: "var(--amber-primary)" }} />
            </div>

            <div className="inline-flex items-center gap-2 bg-muted border border-border rounded-full px-3 py-1 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse" />
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Próximamente
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              Estamos preparando el{" "}
              <span style={{ color: "var(--blue-primary)" }}>ingreso</span>
            </h1>

            <p className="text-muted-foreground leading-relaxed mb-8">
              Por ahora el registro está cerrado. Nuestro equipo está
              trabajando internamente para abrir el acceso muy pronto.
              Mientras tanto, escríbenos y conversemos.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-foreground bg-muted border border-border hover:bg-muted transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al inicio
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-foreground transition-all"
                style={{
                  background:
                    "var(--amber-primary)",
                }}
              >
                <Mail className="w-4 h-4" />
                Contáctanos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupClosed;
