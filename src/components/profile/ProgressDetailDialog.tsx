

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, GraduationCap, Calendar } from "lucide-react";

interface ProgressDetailItem {
  name: string;
  completedDate: string;
  period: string;
  courseName?: string; // Added for lessons to show which course they belong to
}

interface ProgressDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: "courses" | "lessons";
  data: ProgressDetailItem[];
  selectedPeriod: string;
  periodLabel: string;
}

const ProgressDetailDialog: React.FC<ProgressDetailDialogProps> = ({
  isOpen,
  onClose,
  type,
  data,
  selectedPeriod,
  periodLabel
}) => {
  const isCourses = type === "courses";
  const Icon = isCourses ? GraduationCap : BookOpen;
  const title = isCourses ? "Cursos Completados" : "Lecciones Completadas";
  const itemName = isCourses ? "cursos" : "lecciones";

  const totalCount = data.length;
  const hasData = totalCount > 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            {title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 flex-1 overflow-hidden">
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-800 mb-1">{totalCount}</div>
            <div className="text-sm text-slate-600">
              {itemName} durante {periodLabel}
            </div>
          </div>

          {hasData ? (
            <div className="space-y-2 flex-1 overflow-hidden">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                <Calendar className="h-4 w-4" />
                Lista completa
              </div>
              
              <div className="max-h-96 overflow-y-auto space-y-2 pr-2">
                {data.map((item, index) => (
                  <Card key={index} className="border-0 bg-slate-50">
                    <CardContent className="p-3">
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-slate-800">
                          {item.name}
                        </div>
                        {!isCourses && item.courseName && (
                          <div className="text-xs text-slate-600 bg-slate-200 px-2 py-1 rounded-md w-fit">
                            Curso: {item.courseName}
                          </div>
                        )}
                        <div className="text-xs text-slate-500">
                          Completado: {item.completedDate}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <Card className="border-0 bg-slate-50">
              <CardContent className="p-4 text-center">
                <div className="text-slate-500 text-sm">
                  No hay {itemName} completados en este período
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProgressDetailDialog;

