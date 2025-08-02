import { getOrganizationData } from "@/lib/data";
import type { PerspectiveName } from "@/lib/types";
import { Target, Users, Workflow, BrainCircuit } from 'lucide-react';
import StrategyDashboard from "@/components/strategy-dashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ObjectivesPage() {
  const data = getOrganizationData();

  const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
    Financeira: <Target className="h-5 w-5 text-muted-foreground" />,
    Cliente: <Users className="h-5 w-5 text-muted-foreground" />,
    'Processos Internos': <Workflow className="h-5 w-5 text-muted-foreground" />,
    'Aprendizado e Crescimento': <BrainCircuit className="h-5 w-5 text-muted-foreground" />,
  };

  return (
    <Card>
        <CardHeader>
            <CardTitle>Objetivos Estratégicos, KPIs e Planos de Ação</CardTitle>
            <CardDescription>
                Explore os objetivos, indicadores e planos de ação para cada perspectiva do Balanced Scorecard.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <StrategyDashboard data={data} perspectiveIcons={perspectiveIcons}/>
        </CardContent>
    </Card>
  );
}
