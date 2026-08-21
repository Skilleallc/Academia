
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Index from "./pages/Index";

import Login from "./pages/Login";
import SignupClosed from "./pages/SignupClosed";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Admin from "./pages/Admin";
import Academy from "./pages/Academy";
import StudyCatalog from "./pages/StudyCatalog";
import TrainingMaterials from "./pages/TrainingMaterials";
import Checkout from "./pages/Checkout";
import CoachingPage from "./pages/Coaching";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import Diagnostic from "./pages/Diagnostic";
import NotFound from "./pages/NotFound";
import Staffing from "./pages/Staffing";
import Nosotros from "./pages/Nosotros";
import Servicios from "./pages/Servicios";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <HashRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/coaching" element={<CoachingPage />} />
            <Route path="/asesoria" element={<CoachingPage />} />
            
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignupClosed />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/study-catalog" element={<StudyCatalog />} />
            <Route path="/training-materials" element={<TrainingMaterials />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/diagnostic" element={<Diagnostic />} />
            <Route path="/staffing" element={<Staffing />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/sobre-nosotros" element={<Nosotros />} />
            <Route path="/servicios" element={<Servicios />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

