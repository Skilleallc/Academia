import React from "react";
import { Switch } from "@/components/ui/switch";
import { Map, List } from "lucide-react";

interface ViewToggleProps {
  isClassicView: boolean;
  onToggle: (value: boolean) => void;
}

const ViewToggle: React.FC<ViewToggleProps> = ({ isClassicView, onToggle }) => {
  return (
    <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-md">
      <button
        type="button"
        onClick={() => onToggle(false)}
        className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
          !isClassicView ? "text-slate-900" : "text-slate-400"
        }`}
      >
        <Map className="h-3.5 w-3.5" />
        Vista Mapa
      </button>
      <Switch
        checked={isClassicView}
        onCheckedChange={onToggle}
        aria-label="Cambiar vista"
      />
      <button
        type="button"
        onClick={() => onToggle(true)}
        className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
          isClassicView ? "text-slate-900" : "text-slate-400"
        }`}
      >
        <List className="h-3.5 w-3.5" />
        Vista Clásica
      </button>
    </div>
  );
};

export default ViewToggle;
