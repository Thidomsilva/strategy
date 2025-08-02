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
}

export default function StrategyDashboard({ data, perspectiveIcons }: StrategyDashboardProps) {
  const [mainView, setMainView] = useState('bsc');

  return (
    <Tabs value={mainView} onValueChange={setMainView} className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:w-96">
        <TabsTrigger value="bsc">Visão BSC</TabsTrigger>
        <TabsTrigger value="departments">Visão por Departamento</TabsTrigger>
      </TabsList>
      <TabsContent value="bsc" className="mt-4">
        <BscView perspectives={data.perspectives} perspectiveIcons={perspectiveIcons} organizationData={data} />
      </TabsContent>
      <TabsContent value="departments" className="mt-4">
        <DepartmentView />
      </TabsContent>
    </Tabs>
  );
}

interface BscViewProps {
  perspectives: Perspective[];
  perspectiveIcons: Record<PerspectiveName, React.ReactNode>;
  organizationData: OrganizationData;
}

function BscView({ perspectives, perspectiveIcons, organizationData }: BscViewProps) {
  return (
    <Tabs defaultValue={perspectives[0]?.name || 'Financeira'} className="w-full" orientation="vertical">
      <TabsList className="w-full md:w-auto grid grid-cols-2 md:grid-cols-4 lg:inline-flex mb-4">
        {perspectives.map((p) => (
          <TabsTrigger key={p.name} value={p.name} className="flex gap-2 items-center justify-start md:justify-center">
            {perspectiveIcons[p.name]}
            <span>{p.name}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      {perspectives.map((p) => (
        <TabsContent key={p.name} value={p.name} className="mt-0 md:pl-4">
          <Accordion type="single" collapsible className="w-full" defaultValue={p.objectives[0]?.id}>
            {p.objectives.map((objective) => (
              <AccordionItem key={objective.id} value={objective.id}>
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  {objective.name}
                </AccordionTrigger>
                <AccordionContent className="space-y-6 pt-2">
                  <div>
                    <h3 className="text-md font-medium mb-2 text-muted-foreground">Indicadores Chave de Desempenho</h3>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {objective.kpis.map((kpi) => (
                        <KpiCard key={kpi.id} kpi={kpi} objective={objective} perspective={p} organizationData={organizationData} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-md font-medium mb-2 text-muted-foreground">Planos de Ação</h3>
                    <ActionPlanTable actionPlans={objective.actionPlans} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>
      ))}
    </Tabs>
  );
}
