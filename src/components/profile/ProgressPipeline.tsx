
import React, { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useProgressData } from "./hooks/useProgressData";
import { periodOptions } from "./constants/periodOptions";
import ProgressSummaryCards from "./components/ProgressSummaryCards";
import ProgressDescriptiveSummary from "./components/ProgressDescriptiveSummary";
import ProgressDetailDialog from "./ProgressDetailDialog";

const ProgressPipeline = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("last12months");
  const [dialogOpen, setDialogOpen] = useState<"courses" | "lessons" | null>(null);
  
  const { coursesData, lessonsData, isLoading } = useProgressData(selectedPeriod);

  const getPeriodLabel = () => {
    const option = periodOptions.find(opt => opt.value === selectedPeriod);
    return option ? option.label.toLowerCase() : "el período seleccionado";
  };

  const handleNumberClick = (type: "courses" | "lessons") => {
    setDialogOpen(type);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando datos...</div>;
  }

  const totalCourses = coursesData.length;
  const totalLessons = lessonsData.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Mi Progreso</h3>
          <p className="text-sm text-slate-600">Visualiza tu progreso en cursos y lecciones</p>
        </div>
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {periodOptions.map(option => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ProgressSummaryCards
        totalCourses={totalCourses}
        totalLessons={totalLessons}
        periodLabel={getPeriodLabel()}
        onCoursesClick={() => handleNumberClick("courses")}
        onLessonsClick={() => handleNumberClick("lessons")}
      />

      <ProgressDescriptiveSummary
        totalCourses={totalCourses}
        totalLessons={totalLessons}
        periodLabel={getPeriodLabel()}
      />

      <ProgressDetailDialog
        isOpen={dialogOpen === "courses"}
        onClose={() => setDialogOpen(null)}
        type="courses"
        data={coursesData}
        selectedPeriod={selectedPeriod}
        periodLabel={getPeriodLabel()}
      />
      
      <ProgressDetailDialog
        isOpen={dialogOpen === "lessons"}
        onClose={() => setDialogOpen(null)}
        type="lessons"
        data={lessonsData}
        selectedPeriod={selectedPeriod}
        periodLabel={getPeriodLabel()}
      />
    </div>
  );
};

export default ProgressPipeline;
