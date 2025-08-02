
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getOrganizationData } from "@/lib/data";
import type { Perspective, PerspectiveName, Objective as ObjectiveType } from '@/lib/types';
import { DollarSign, Users, Workflow, BrainCircuit, Plus, ListChecks } from 'lucide-react';
import DepartmentView from '@/components/department-view';

const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
  Financeira: <DollarSign className="h-6 w-6 text-primary" />,
  Cliente: <Users className="h-6 w-6 text-primary" />,
  'Processos Internos': <Workflow className="h-6 w-6 text-primary" />,
  'Aprendizado e Crescimento': <BrainCircuit className="h-6 w-6 text-primary" />,
};


const PerspectiveCard = ({ perspective }: { perspective: Perspective }) => {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {perspectiveIcons[perspective.name]}
            <span>{perspective.name}</span>
          </div>
          <Button variant="ghost" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Novo Objetivo
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {perspective.objectives.length > 0 ? (
          <ul className="space-y-2">
            {perspective.objectives.map((obj) => (
              <li key={obj.id} className="text-sm text-muted-foreground p-2 border rounded-md">{obj.name}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">Nenhum objetivo cadastrado.</p>
        )}
      </CardContent>
    </Card>
  )
}

const FundamentosView = () => (
    <Card>
        <CardHeader>
            <CardTitle>Fundamentos</CardTitle>
            <CardDescription>Missão, Visão e Valores da organização.</CardDescription>
        </CardHeader>
        <CardContent>
            {/* Conteúdo dos Fundamentos aqui */}
             <p className="text-sm text-muted-foreground">Em construção.</p>
        </CardContent>
    </Card>
)

const SwotView = () => (
     <Card>
        <CardHeader>
            <CardTitle>Análise SWOT</CardTitle>
            <CardDescription>Forças, Fraquezas, Oportunidades e Ameaças.</CardDescription>
        </CardHeader>
        <CardContent>
            {/* Conteúdo da Análise SWOT aqui */}
            <p className="text-sm text-muted-foreground">Em construção.</p>
        </CardContent>
    </Card>
)


export default function StrategyPage() {
  const [data, setData] = useState(getOrganizationData());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Estratégia</h1>
          <p className="text-muted-foreground">Defina missão, visão, valores e objetivos estratégicos</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Novo Objetivo
        </Button>
      </div>

      <Tabs defaultValue="bsc">
        <TabsList>
          <TabsTrigger value="fundamentals">Fundamentos</TabsTrigger>
          <TabsTrigger value="bsc">Objetivos BSC</TabsTrigger>
          <TabsTrigger value="swot">Análise SWOT</TabsTrigger>
        </TabsList>

        <TabsContent value="fundamentals" className="mt-4">
          <FundamentosView />
        </TabsContent>

        <TabsContent value="bsc" className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.perspectives.map((perspective) => (
              <PerspectiveCard key={perspective.name} perspective={perspective} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="swot" className="mt-4">
            <SwotView />
        </TabsContent>

      </Tabs>
    </div>
  );
}
