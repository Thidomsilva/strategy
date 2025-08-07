

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Upload, List, CheckCircle, AlertCircle, Loader, AlertTriangle, ExternalLink } from 'lucide-react';
import { getAllActionPlans } from '@/lib/firebase/firestore';
import type { ActionPlan } from '@/lib/types';
import ActionPlanTable from '@/components/action-plan-table';
import AddActionPlanForm from './add-action-plan-form';
import SeedingButton from '@/components/seeding-button';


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

const FirestoreNotEnabledError = () => (
    <Card className="border-destructive">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle />
                Ação Necessária: Banco de Dados Firestore Não Encontrado
            </CardTitle>
            <CardDescription className="text-destructive">
                Ocorreu um erro ao tentar conectar ao seu banco de dados. A causa mais provável é que o Cloud Firestore ainda não foi criado ou ativado no seu projeto Firebase.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <p className="text-sm">Para resolver este problema, siga os passos abaixo:</p>
            <ol className="list-decimal list-inside space-y-2 text-sm bg-muted p-4 rounded-md">
                <li>Acesse o <strong className="font-semibold">Console do Firebase</strong> do seu projeto.</li>
                <li>No menu lateral, clique em <strong className="font-semibold">Build {'>'} Firestore Database</strong>.</li>
                <li>Clique no botão <strong className="font-semibold">"Criar banco de dados"</strong>.</li>
                <li>Escolha o modo de <strong className="font-semibold">Produção</strong> e clique em "Avançar".</li>
                <li>Selecione uma localização para o seu banco de dados (por exemplo, <code className="bg-muted-foreground/20 px-1 py-0.5 rounded">southamerica-east1 (São Paulo)</code>) e clique em <strong className="font-semibold">"Ativar"</strong>.</li>
                 <li>Após a criação, <strong className="font-semibold">popule o banco de dados</strong> usando o botão abaixo e depois atualize esta página.</li>
            </ol>
             <div className="flex items-center gap-4">
                <Button asChild>
                    <a href="https://console.firebase.google.com/project/strategy-bsc/firestore" target="_blank" rel="noopener noreferrer">
                        Ir para o Console do Firebase
                        <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                </Button>
                <SeedingButton />
             </div>
        </CardContent>
    </Card>
);

export default async function ActionPlansPage() {
 try {
    const actionPlans = await getAllActionPlans();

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
            <AddActionPlanForm onAddPlan={() => {}} />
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
                  <AddActionPlanForm onAddPlan={() => {}} />
               </div>
            </div>
          )}
        </div>
      </div>
    );
 } catch (error: any) {
    if (error.code === 'not-found' || (error.message && error.message.includes('NOT_FOUND'))) {
        return <FirestoreNotEnabledError />;
    }
    
    // Fallback for other errors
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-destructive">Erro Inesperado</CardTitle>
            </CardHeader>
            <CardContent>
                <p>Ocorreu um erro ao carregar os dados dos planos de ação.</p>
                <pre className="mt-4 p-4 bg-muted rounded-md text-xs overflow-auto">
                    {error.message}
                </pre>
            </CardContent>
        </Card>
    )
 }
}