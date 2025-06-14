
import React from "react";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCw } from "lucide-react";
import { useSkillsData } from "./hooks/useSkillsData";
import SkillsRadarVisualization from "./components/SkillsRadarVisualization";
import SkillsLevelDisplay from "./components/SkillsLevelDisplay";
import SkillsEmptyState from "./components/SkillsEmptyState";
import SampleDataIndicator from "./components/SampleDataIndicator";

const SkillsRadarChart = () => {
  const {
    skillsData,
    skillValues,
    isLoading,
    isSampleData,
    generateSampleData,
    clearSampleData
  } = useSkillsData();

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando evaluación...</div>;
  }

  const hasRealData = skillsData.some(skill => skill.value > 0) && !isSampleData;
  const hasAnyData = skillsData.some(skill => skill.value > 0);
  console.log("Has real data:", hasRealData);
  console.log("Has any data:", hasAnyData);
  console.log("Is sample data:", isSampleData);
  console.log("Current skillsData:", skillsData);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Evaluación de Habilidades</h3>
          <p className="text-sm text-slate-600">
            Los valores se calculan automáticamente a partir de las pruebas completadas en los cursos
          </p>
        </div>
        <div className="flex gap-2">
          {!hasRealData && !isSampleData && (
            <Button
              onClick={generateSampleData}
              variant="outline"
              size="sm"
              className="shadow-soft hover:shadow-medium"
            >
              <Plus className="h-4 w-4 mr-2" />
              Datos de Ejemplo
            </Button>
          )}
          {isSampleData && (
            <Button
              onClick={clearSampleData}
              variant="outline"
              size="sm"
              className="shadow-soft hover:shadow-medium"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Limpiar Ejemplo
            </Button>
          )}
        </div>
      </div>

      {!hasAnyData ? (
        <SkillsEmptyState />
      ) : (
        <div className="space-y-4">
          {isSampleData && <SampleDataIndicator />}
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SkillsRadarVisualization skillsData={skillsData} />
            <SkillsLevelDisplay skillValues={skillValues} />
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsRadarChart;
