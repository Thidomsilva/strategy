import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { getOrganizationData } from '@/lib/data';
import StrategyDashboard from '@/components/strategy-dashboard';
import { Icons } from '@/components/icons';
import { Target, Users, Workflow, BrainCircuit } from 'lucide-react';
import type { PerspectiveName } from '@/lib/types';

export default function DashboardPage() {
  const data = getOrganizationData();

  const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
    Financeira: <Target className="h-5 w-5 text-muted-foreground" />,
    Cliente: <Users className="h-5 w-5 text-muted-foreground" />,
    'Processos Internos': <Workflow className="h-5 w-5 text-muted-foreground" />,
    'Aprendizado e Crescimento': <BrainCircuit className="h-5 w-5 text-muted-foreground" />,
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Missão</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{data.mission}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Visão</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{data.vision}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Valores Fundamentais</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {data.values.map((value) => (
                <li key={value} className="text-muted-foreground flex items-center gap-2">
                  <Icons.value className="h-4 w-4 text-accent" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Balanced Scorecard</CardTitle>
            <CardDescription>Acompanhe os objetivos e KPIs da sua organização.</CardDescription>
        </CardHeader>
        <CardContent>
            <StrategyDashboard data={data} perspectiveIcons={perspectiveIcons} />
        </CardContent>
      </Card>
    </>
  );
}
