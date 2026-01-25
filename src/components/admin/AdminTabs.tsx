
import { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, Target, Users, 
  GraduationCap, Video, Settings, Home, DollarSign 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface TabContentProps {
  children: ReactNode;
}

export const DashboardTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="dashboard">
    {children}
  </TabsContent>
);

export const CoachingTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="coaching">
    {children}
  </TabsContent>
);

export const TrainingTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="training">
    {children}
  </TabsContent>
);

export const AcademiaTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="academia">
    {children}
  </TabsContent>
);

export const VideosTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="videos">
    {children}
  </TabsContent>
);

export const PricingTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="pricing">
    {children}
  </TabsContent>
);

export const AccountTabContent = ({ children }: TabContentProps) => (
  <TabsContent value="account">
    {children}
  </TabsContent>
);

interface AdminTabsProps {
  defaultTab?: string;
  children: ReactNode;
}

const AdminTabs = ({ defaultTab = "videos", children }: AdminTabsProps) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <Button asChild variant="outline" size="sm">
          <Link to="/">
            <Home size={18} className="mr-2" />
            Volver al Inicio
          </Link>
        </Button>
      </div>
      
      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="mb-6 flex flex-wrap">
          <TabsTrigger value="dashboard">
            <BarChart size={18} className="mr-2" />
            Estadísticas
          </TabsTrigger>
          <TabsTrigger value="coaching">
            <Target size={18} className="mr-2" />
            Coaching
          </TabsTrigger>
          <TabsTrigger value="training">
            <Users size={18} className="mr-2" />
            Formación
          </TabsTrigger>
          <TabsTrigger value="academia">
            <GraduationCap size={18} className="mr-2" />
            Academia
          </TabsTrigger>
          <TabsTrigger value="videos">
            <Video size={18} className="mr-2" />
            Videos
          </TabsTrigger>
          <TabsTrigger value="pricing">
            <DollarSign size={18} className="mr-2" />
            Pricing
          </TabsTrigger>
          <TabsTrigger value="account">
            <Settings size={18} className="mr-2" />
            Cuenta
          </TabsTrigger>
        </TabsList>
        
        {children}
      </Tabs>
    </div>
  );
};

export default AdminTabs;
