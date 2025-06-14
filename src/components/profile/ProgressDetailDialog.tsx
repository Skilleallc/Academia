
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, GraduationCap, Calendar } from "lucide-react";

interface ProgressDetailData {
  period: string;
  count: number;
}

interface ProgressDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: "courses" | "lessons";
  data: ProgressDetailData[];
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

  const totalCount = data.reduce((sum, item) => sum + item.count, 0);
  const hasData = totalCount > 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            {title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-800 mb-1">{totalCount}</div>
            <div className="text-sm text-slate-600">
              {itemName} durante {periodLabel}
            </div>
          </div>

          {hasData ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                <Calendar className="h-4 w-4" />
                Desglose por período
              </div>
              
              <div className="max-h-48 overflow-y-auto space-y-2">
                {data.map((item, index) => (
                  item.count > 0 && (
                    <Card key={index} className="border-0 bg-slate-50">
                      <CardContent className="p-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-slate-700 capitalize">
                            {item.period}
                          </span>
                          <span className="text-sm font-bold text-primary">
                            {item.count} {item.count === 1 ? (isCourses ? 'curso' : 'lección') : itemName}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  )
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
