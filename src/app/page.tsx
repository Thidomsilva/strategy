import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getOrganizationData } from '@/lib/data';
import StrategyDashboard from '@/components/strategy-dashboard';
import { Icons } from '@/components/icons';
import { Target, Users, Workflow, BrainCircuit } from 'lucide-react';
import type { PerspectiveName } from '@/lib/types';

export default function Home() {
  const data = getOrganizationData();

  const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
    Financeira: <Target className="h-5 w-5 text-muted-foreground" />,
    Cliente: <Users className="h-5 w-5 text-muted-foreground" />,
    'Processos Internos': <Workflow className="h-5 w-5 text-muted-foreground" />,
    'Aprendizado e Crescimento': <BrainCircuit className="h-5 w-5 text-muted-foreground" />,
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Estratégia<span className="font-light">BSC</span>
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
        </section>

        <StrategyDashboard data={data} perspectiveIcons={perspectiveIcons}/>
      </main>
    </div>
  );
}
