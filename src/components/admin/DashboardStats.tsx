
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell
} from "@/components/ui/table";
import { BriefcaseBusiness, Users, GraduationCap } from "lucide-react";

interface Stats {
  views: number;
  applications: number;
  conversions: number;
  lastMonth: {
    views: number;
    applications: number;
    conversions: number;
  };
}

interface DashboardStatsProps {
  stats: {
    recruitment: Stats;
    training: Stats;
    academy: Stats;
  };
}

const calculateGrowth = (current: number, previous: number) => {
  const growth = ((current - previous) / previous) * 100;
  return growth.toFixed(1);
};

const DashboardStats = ({ stats }: DashboardStatsProps) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BriefcaseBusiness size={20} className="mr-2 text-primary" />
              Reclutamiento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">Visitas</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.recruitment.views, stats.recruitment.lastMonth.views)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.recruitment.views}</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">Aplicaciones</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.recruitment.applications, stats.recruitment.lastMonth.applications)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.recruitment.applications}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users size={20} className="mr-2 text-primary" />
              Formación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">Visitas</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.training.views, stats.training.lastMonth.views)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.training.views}</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">Inscripciones</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.training.applications, stats.training.lastMonth.applications)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.training.applications}</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap size={20} className="mr-2 text-primary" />
              Academia
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">Visitas</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.academy.views, stats.academy.lastMonth.views)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.academy.views}</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-500">Matriculaciones</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.academy.applications, stats.academy.lastMonth.applications)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.academy.applications}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Rendimiento General</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Servicio</TableHead>
                <TableHead>Visitas</TableHead>
                <TableHead>Aplicaciones</TableHead>
                <TableHead>Conversiones</TableHead>
                <TableHead>Tasa</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Reclutamiento</TableCell>
                <TableCell>{stats.recruitment.views}</TableCell>
                <TableCell>{stats.recruitment.applications}</TableCell>
                <TableCell>{stats.recruitment.conversions}</TableCell>
                <TableCell>
                  {((stats.recruitment.conversions / stats.recruitment.views) * 100).toFixed(1)}%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Formación</TableCell>
                <TableCell>{stats.training.views}</TableCell>
                <TableCell>{stats.training.applications}</TableCell>
                <TableCell>{stats.training.conversions}</TableCell>
                <TableCell>
                  {((stats.training.conversions / stats.training.views) * 100).toFixed(1)}%
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Academia</TableCell>
                <TableCell>{stats.academy.views}</TableCell>
                <TableCell>{stats.academy.applications}</TableCell>
                <TableCell>{stats.academy.conversions}</TableCell>
                <TableCell>
                  {((stats.academy.conversions / stats.academy.views) * 100).toFixed(1)}%
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
};

export default DashboardStats;
