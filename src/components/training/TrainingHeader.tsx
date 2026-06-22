
import React from "react";

interface TrainingHeaderProps {
  currentBranch?: {
    title: string;
    description: string;
  } | null;
}

const TrainingHeader: React.FC<TrainingHeaderProps> = ({ currentBranch }) => {
  if (!currentBranch) return null;

  return (
    <div className="bg-primary text-foreground py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">{currentBranch.title}</h1>
        <p className="text-primary-foreground/90">{currentBranch.description}</p>
      </div>
    </div>
  );
};

export default TrainingHeader;
