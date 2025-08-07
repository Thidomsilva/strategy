

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Upload, List, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { getAllActionPlans } from '@/lib/firebase/firestore';
import type { ActionPlan } from '@/lib/types';
import ActionPlanTable from '@/components/action-plan-table';
import AddActionPlanForm from './add-action-plan-form';


const StatCard = ({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) => (
  <Card className="shadow-sm">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default async function ActionPlansPage() {
  const actionPlans = await getAllActionPlans();
  
  const handleAddPlan = (newPlan: ActionPlan) => {
    // This needs to be a server action to revalidate data
    // For now, it won't update the UI immediately
  }

  const totalActions = actionPlans.length;
  const inProgressActions = actionPlans.filter(p => p.status === 'Em Progresso').length;
  const completedActions = actionPlans.filter(p => p.status === 'Concluído').length;
  const highPriorityActions = actionPlans.filter(p => p.priority === 'Alta' && p.status !== 'Concluído').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Planos de Ação</h1>
          <p className="text-muted-foreground">Gerencie as ações necessárias para atingir seus objetivos</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Importar Excel
          </Button>
          <AddActionPlanForm onAddPlan={handleAddPlan} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total de Ações" value={totalActions} icon={<List className="h-4 w-4 text-muted-foreground" />} />
        <StatCard title="Em Andamento" value={inProgressActions} icon={<Loader className="h-4 w-4 text-muted-foreground" />} />
        <StatCard title="Concluídas" value={completedActions} icon={<CheckCircle className="h-4 w-4 text-muted-foreground" />} />
        <StatCard title="Alta Prioridade" value={highPriorityActions} icon={<AlertCircle className="h-4 w-4 text-red-500" />} />
      </div>

      <div>
        {actionPlans.length > 0 ? (
          <Card>
            <CardContent className="p-0">
               <ActionPlanTable actionPlans={actionPlans} />
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-md border border-dashed py-24 text-center">
            <p className="text-muted-foreground">Nenhum plano de ação criado ainda.</p>
             <div className="mt-4">
                <AddActionPlanForm onAddPlan={handleAddPlan} />
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
