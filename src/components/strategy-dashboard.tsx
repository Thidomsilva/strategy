'use client';

import { useState } from 'react';
import type { OrganizationData, Perspective, PerspectiveName } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import KpiCard from './kpi-card';
import ActionPlanTable from './action-plan-table';
import DepartmentView from './department-view';

interface StrategyDashboardProps {
  data: OrganizationData;
  perspectiveIcons: Record<PerspectiveName, React.ReactNode>;
  showTabs?: boolean;
}

export default function StrategyDashboard({ data, perspectiveIcons, showTabs = true }: StrategyDashboardProps) {
  const [mainView, setMainView] = useState('bsc');
  const showDepartmentView = data.perspectives.some(p => p.objectives.some(o => o.actionPlans.length > 0));

  if (!showTabs) {
    return <BscView perspectives={data.perspectives} perspectiveIcons={perspectiveIcons} />;
  }

  return (
    <Tabs value={mainView} onValueChange={setMainView} className="w-full">
        {showDepartmentView && (
            <TabsList className="grid w-full grid-cols-2 md:w-96 mb-4">
                <TabsTrigger value="bsc">Visão BSC</TabsTrigger>
                <TabsTrigger value="departments">Visão por Departamento</TabsTrigger>
            </TabsList>
        )}
      <TabsContent value="bsc" className="mt-0">
        <BscView perspectives={data.perspectives} perspectiveIcons={perspectiveIcons} />
      </TabsContent>
       {showDepartmentView && (
        <TabsContent value="departments" className="mt-0">
            <DepartmentView />
        </TabsContent>
       )}
    </Tabs>
  );
}

interface BscViewProps {
  perspectives: Perspective[];
  perspectiveIcons: Record<PerspectiveName, React.ReactNode>;
}

function BscView({ perspectives, perspectiveIcons }: BscViewProps) {
  return (
    <Tabs defaultValue={perspectives[0]?.name || 'Financeira'} className="w-full lg:grid lg:grid-cols-[200px_1fr] lg:gap-6" orientation="vertical">
      <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-col lg:h-auto mb-4 lg:mb-0">
        {perspectives.map((p) => (
          <TabsTrigger key={p.name} value={p.name} className="flex gap-2 items-center justify-start lg:justify-start">
            {perspectiveIcons[p.name]}
            <span>{p.name}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="lg:col-span-1">
        {perspectives.map((p) => (
            <TabsContent key={p.name} value={p.name} className="mt-0">
            <Accordion type="single" collapsible className="w-full" defaultValue={p.objectives[0]?.id}>
                {p.objectives.map((objective) => (
                <AccordionItem key={objective.id} value={objective.id}>
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    {objective.name}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-6 pt-2">
                    {objective.kpis.length > 0 && (
                        <div>
                            <h3 className="text-md font-medium mb-2 text-muted-foreground">Indicadores Chave de Desempenho</h3>
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {objective.kpis.map((kpi) => (
                                <KpiCard key={kpi.id} kpi={kpi} />
                            ))}
                            </div>
                        </div>
                    )}
                    {objective.actionPlans.length > 0 && (
                        <div>
                            <h3 className="text-md font-medium mb-2 text-muted-foreground">Planos de Ação</h3>
                            <ActionPlanTable actionPlans={objective.actionPlans} />
                        </div>
                    )}
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
            </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
