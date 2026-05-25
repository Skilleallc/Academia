import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AcademiaIntro from "@/components/academia/AcademiaIntro";
import SystemGuide from "@/components/academia/SystemGuide";
import { BookOpen, Map } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Academy = () => {
  const [activeTab, setActiveTab] = useState("intro");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Sticky Tabs Header */}
        <div className="sticky top-[65px] z-40 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full justify-start h-14 bg-transparent p-0 gap-0">
                <TabsTrigger
                  value="intro"
                  className="flex items-center gap-2 px-6 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-foreground font-medium transition-colors"
                >
                  <BookOpen size={18} />
                  La Academia
                </TabsTrigger>
                <TabsTrigger
                  value="guide"
                  className="flex items-center gap-2 px-6 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-foreground font-medium transition-colors"
                >
                  <Map size={18} />
                  Guía del Sistema
                </TabsTrigger>
              </TabsList>

              <TabsContent value="intro" className="mt-0 p-0">
                <AcademiaIntro onSwitchToGuide={() => setActiveTab("guide")} />
              </TabsContent>

              <TabsContent value="guide" className="mt-0 p-0">
                <SystemGuide onSwitchToIntro={() => setActiveTab("intro")} />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Academy;
