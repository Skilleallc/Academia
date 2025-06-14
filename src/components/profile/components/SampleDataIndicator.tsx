
import React from "react";

const SampleDataIndicator: React.FC = () => {
  return (
    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
        <p className="text-sm text-yellow-800 font-medium">
          Mostrando datos de ejemplo temporales
        </p>
      </div>
      <p className="text-xs text-yellow-700 mt-1">
        Estos valores son solo para demostración y se perderán al refrescar la página
      </p>
    </div>
  );
};

export default SampleDataIndicator;
