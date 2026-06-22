
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell
} from "@/components/ui/table";
import { Target, Users, GraduationCap } from "lucide-react";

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
    coaching: Stats;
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
              <Target size={20} className="mr-2 text-primary" />
              Coaching
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-muted-foreground">Visitas</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.coaching.views, stats.coaching.lastMonth.views)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.coaching.views}</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-muted-foreground">Aplicaciones</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.coaching.applications, stats.coaching.lastMonth.applications)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.coaching.applications}</div>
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
                  <span className="text-sm text-muted-foreground">Visitas</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.training.views, stats.training.lastMonth.views)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.training.views}</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-muted-foreground">Inscripciones</span>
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
                  <span className="text-sm text-muted-foreground">Visitas</span>
                  <span className="text-sm text-green-600">
                    +{calculateGrowth(stats.academy.views, stats.academy.lastMonth.views)}%
                  </span>
                </div>
                <div className="text-2xl font-bold">{stats.academy.views}</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-muted-foreground">Matriculaciones</span>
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
                <TableCell className="font-medium">Coaching</TableCell>
                <TableCell>{stats.coaching.views}</TableCell>
                <TableCell>{stats.coaching.applications}</TableCell>
                <TableCell>{stats.coaching.conversions}</TableCell>
                <TableCell>
                  {((stats.coaching.conversions / stats.coaching.views) * 100).toFixed(1)}%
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
