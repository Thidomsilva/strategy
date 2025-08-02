import { getOrganizationData } from "@/lib/data";
import type { PerspectiveName } from "@/lib/types";
import { Target, Users, Workflow, BrainCircuit } from 'lucide-react';
import StrategyDashboard from "@/components/strategy-dashboard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function StrategicMapPage() {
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
            <CardTitle>Mapa Estratégico</CardTitle>
            <CardDescription>
                Visualize a relação de causa e efeito entre os objetivos estratégicos nas diferentes perspectivas do BSC.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <StrategyDashboard data={data} perspectiveIcons={perspectiveIcons} showTabs={false} />
        </CardContent>
    </Card>
  );
}
