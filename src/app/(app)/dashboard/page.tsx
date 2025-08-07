
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckSquare, Target, BarChart2, ListTodo, ArrowDown, ArrowUp, AlertTriangle, ExternalLink, Circle } from 'lucide-react';
import { getPerspectives } from "@/lib/firebase/firestore";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Objective, Perspective, ActionPlan, KPI } from "@/lib/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { seedDatabase } from "@/lib/firebase/firestore";
import SeedingButton from "@/components/seeding-button";

// --- HELPERS (permanecem no servidor) ---
const getKpiPerformance = (kpi: KPI) => kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
const getObjectivePerformance = (objective: Objective) => {
    if (!objective.kpis || objective.kpis.length === 0) return 0;
    const totalPerformance = objective.kpis.reduce((acc, kpi) => acc + getKpiPerformance(kpi), 0);
    return totalPerformance / objective.kpis.length;
}
const getPerformanceColor = (performance: number) => {
    if (performance >= 90) return "text-success";
    if (performance >= 70) return "text-warning";
    return "text-destructive";
}

// --- COMPONENTES DE SERVIDOR ---

const StatCard = ({ title, value, change, changeValue, changeColor, changeIcon }: { title: string, value: string, change?: string, changeValue?: string, changeColor?: string, changeIcon?: React.ReactNode }) => (
    <Card className="shadow-sm">
        <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex items-end justify-between">
            <div className="text-2xl md:text-3xl font-bold">{value}</div>
            {change && (
                <div className={cn("flex items-center text-xs", changeColor || 'text-muted-foreground')}>
                    {changeIcon}
                    <span className="ml-1">{change}</span>
                </div>
            )}
        </CardContent>
    </Card>
);

const DashboardBlock = ({ title, icon, children, className }: { title: string, icon: React.ReactNode, children: React.ReactNode, className?: string }) => (
    <Card className={cn("shadow-sm", className)}>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-gray-700">
                {icon}
                <span>{title}</span>
            </CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
)

const ActionStatusBlock = ({ plans }: { plans: ActionPlan[] }) => {
    const statusCounts = plans.reduce((acc, plan) => {
        acc[plan.status] = (acc[plan.status] || 0) + 1;
        return acc;
    }, {} as Record<ActionPlan['status'], number>);
    
    const statusColors: Record<ActionPlan['status'], string> = {
        'Em Progresso': 'bg-blue-500/20 text-blue-600',
        'Planejado': 'bg-purple-500/20 text-purple-600',
        'Concluído': 'bg-success/20 text-success',
        'Em Espera': 'bg-yellow-500/20 text-yellow-600',
        'Não Iniciado': 'bg-gray-500/20 text-gray-600',
    }

    return (
        <DashboardBlock title="Status das Ações" icon={<CheckSquare className="text-primary" />}>
            <div className="space-y-4">
                {Object.entries(statusCounts).length > 0 ? Object.entries(statusCounts).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className={cn("h-2.5 w-2.5 rounded-full", statusColors[status as ActionPlan['status']].replace('text-', 'bg-'))}></span>
                            <span>{status}</span>
                        </div>
                        <span className="font-semibold">{count}</span>
                    </div>
                )) : <p className="text-sm text-muted-foreground">Nenhum plano de ação encontrado.</p>}
            </div>
        </DashboardBlock>
    );
};

const PerspectiveProgressBlock = ({ perspectives }: { perspectives: Perspective[] }) => {
    const perspectivePerformances = perspectives.map(p => {
        const objectives = p.objectives;
        if(objectives.length === 0) return { name: p.name, performance: 0 };
        const totalPerformance = objectives.reduce((acc, obj) => acc + getObjectivePerformance(obj), 0);
        return { name: p.name, performance: totalPerformance / objectives.length };
    });

    return (
        <DashboardBlock title="Progresso por Perspectiva" icon={<Target className="text-primary" />}>
            <div className="space-y-4">
                 {perspectivePerformances.length > 0 ? perspectivePerformances.map(p => (
                    <div key={p.name}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-muted-foreground">{p.name}</span>
                            <span className="text-sm font-semibold">{p.performance.toFixed(1)}%</span>
                        </div>
                        <Progress value={p.performance} className="h-2" />
                    </div>
                )) : <p className="text-sm text-muted-foreground">Nenhuma perspectiva encontrada.</p>}
            </div>
        </DashboardBlock>
    );
};

const ObjectiveProgressBlock = ({ objectives }: { objectives: Objective[] }) => (
     <DashboardBlock title="Progresso dos Objetivos" icon={<BarChart2 className="text-primary" />} className="lg:col-span-2">
        <div className="space-y-5">
            {objectives.length > 0 ? objectives.map(obj => {
                const performance = getObjectivePerformance(obj);
                return (
                    <div key={obj.id}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium">{obj.name}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold">{performance.toFixed(0)}%</span>
                                <Circle className={cn("h-3 w-3", getPerformanceColor(performance))} fill="currentColor" />
                            </div>
                        </div>
                        <Progress value={performance} className="h-2" />
                    </div>
                )
            }) : <p className="text-sm text-muted-foreground">Nenhum objetivo encontrado.</p>}
        </div>
    </DashboardBlock>
)

const PendingActionsBlock = ({ actionPlans }: { actionPlans: ActionPlan[] }) => {
    const pendingActions = actionPlans
        .filter(p => p.status !== 'Concluído')
        .sort((a,b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

    const getDaysOverdue = (deadline: string) => {
        const diff = new Date().getTime() - new Date(deadline).getTime();
        return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    }
    
    return (
        <DashboardBlock title="Ações Pendentes" icon={<ListTodo className="text-primary" />}>
            {pendingActions.length > 0 ? (
                <div className="space-y-4">
                    {pendingActions.slice(0, 5).map(plan => (
                        <div key={plan.id}>
                             <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-semibold text-sm">{plan.name}</p>
                                    <p className="text-xs text-destructive">Atrasado {getDaysOverdue(plan.deadline)} dias</p>
                                    <p className="text-xs text-muted-foreground">Responsável: {plan.responsible}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                     <Badge variant={plan.priority === 'Alta' ? 'destructive' : plan.priority === 'Média' ? 'secondary' : 'outline'}>{plan.priority}</Badge>
                                     <p className="text-xs text-muted-foreground mt-1">{plan.department}</p>
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-4">
                    <CheckSquare className="h-10 w-10 mb-4 text-success" />
                    <span>Nenhuma ação pendente!</span>
                </div>
            )}
        </DashboardBlock>
    )
}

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

// --- PÁGINA PRINCIPAL (agora é um Server Component) ---
export default async function DashboardPage() {
    try {
        const perspectives = await getPerspectives();
        
        const allObjectives = perspectives.flatMap(p => p.objectives);
        const allKpis = allObjectives.flatMap(o => o.kpis);
        const allActionPlans = allObjectives.flatMap(o => o.actionPlans);
        
        const overallPerformance = allObjectives.length > 0 
            ? allObjectives.reduce((acc, obj) => acc + getObjectivePerformance(obj), 0) / allObjectives.length
            : 0;
        
        const onTargetKpis = allKpis.filter(kpi => getKpiPerformance(kpi) >= 90).length;
        const pendingActions = allActionPlans.filter(p => p.status !== 'Concluído').length;
        const urgentActions = allActionPlans.filter(p => p.priority === 'Alta' && p.status !== 'Concluído').length;

      return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Visão geral dos seus indicadores estratégicos</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Evolução Geral"
                    value={`${overallPerformance.toFixed(0)}%`}
                    change="-2%"
                    changeColor="text-destructive"
                    changeIcon={<ArrowDown />}
                />
                 <StatCard 
                    title="Indicadores no Alvo"
                    value={`${onTargetKpis}/${allKpis.length}`}
                    change={allKpis.length > 0 ? `${(onTargetKpis / allKpis.length * 100).toFixed(0)}%` : '0%'}
                    changeColor="text-success"
                    changeIcon={<ArrowUp />}
                />
                 <StatCard 
                    title="Pendências Totais"
                    value={String(pendingActions)}
                    change="Estável"
                />
                 <StatCard 
                    title="Ações Urgentes"
                    value={String(urgentActions)}
                    change="Estável"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <ActionStatusBlock plans={allActionPlans} />
               <PerspectiveProgressBlock perspectives={perspectives} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ObjectiveProgressBlock objectives={allObjectives} />
                <PendingActionsBlock actionPlans={allActionPlans} />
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
                    <p>Ocorreu um erro ao carregar os dados do dashboard.</p>
                    <pre className="mt-4 p-4 bg-muted rounded-md text-xs overflow-auto">
                        {error.message}
                    </pre>
                </CardContent>
            </Card>
        )
    }
}
