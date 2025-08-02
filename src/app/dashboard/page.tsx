
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckSquare, Circle, TrendingUp, AlertTriangle, Target, BarChart2, Calendar, ListTodo, ArrowDown, ArrowUp } from 'lucide-react';
import { getOrganizationData, getMonthlyGoals } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Objective, Perspective, ActionPlan } from "@/lib/types";

// --- HELPERS ---
const getKpiPerformance = (kpi) => kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
const getObjectivePerformance = (objective: Objective) => {
    if (objective.kpis.length === 0) return 0;
    const totalPerformance = objective.kpis.reduce((acc, kpi) => acc + getKpiPerformance(kpi), 0);
    return totalPerformance / objective.kpis.length;
}

// --- MAIN COMPONENTS ---

const StatCard = ({ title, value, change, changeValue, changeColor, changeIcon }: { title: string, value: string, change?: string, changeValue?: string, changeColor?: string, changeIcon?: React.ReactNode }) => (
    <Card className="shadow-sm">
        <CardHeader className="pb-4">
            <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex items-end justify-between">
            <div className="text-3xl font-bold">{value}</div>
            {change && (
                <div className={cn("flex items-center text-xs text-muted-foreground", changeColor)}>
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
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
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
        'Em Progresso': 'bg-blue-500',
        'Planejado': 'bg-amber-500',
        'Concluído': 'bg-green-500',
        'Em Espera': 'bg-gray-500',
        'Não Iniciado': 'bg-red-500',
    }

    return (
        <DashboardBlock title="Status das Ações" icon={<CheckSquare className="text-primary" />}>
            <div className="space-y-4">
                {Object.entries(statusCounts).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className={cn("h-2.5 w-2.5 rounded-full", statusColors[status])}></span>
                            <span>{status}</span>
                        </div>
                        <span className="font-semibold">{count}</span>
                    </div>
                ))}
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
                {perspectivePerformances.map(p => (
                    <div key={p.name}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-muted-foreground">{p.name}</span>
                            <span className="text-sm font-semibold">{p.performance.toFixed(1)}%</span>
                        </div>
                        <Progress value={p.performance} className="h-2" />
                    </div>
                ))}
            </div>
        </DashboardBlock>
    );
};

const MonthlyEvolutionBlock = () => {
    const goals = getMonthlyGoals();
    const allKpis = getOrganizationData().perspectives.flatMap(p => p.objectives).flatMap(o => o.kpis);
    const monthlyPerformance: { [month: string]: { planned: number, achieved: number } } = {};

    for (const kpiId in goals) {
        const kpi = allKpis.find(k => k.id === kpiId);
        if (kpi) {
            goals[kpiId].forEach(goal => {
                if (goal.achieved !== null && goal.planned !== null && goal.planned > 0) {
                    if (!monthlyPerformance[goal.month]) {
                        monthlyPerformance[goal.month] = { planned: 0, achieved: 0 };
                    }
                    // Normalize to a common scale if needed, for now just sum up
                    monthlyPerformance[goal.month].planned += goal.planned;
                    monthlyPerformance[goal.month].achieved += goal.achieved;
                }
            });
        }
    }
    
    const evolutionData = Object.entries(monthlyPerformance)
        .map(([month, data]) => ({
            month,
            performance: data.planned > 0 ? (data.achieved / data.planned) * 100 : 0
        }))
        .slice(0, 5); // Display first 5 months with data

    return (
        <DashboardBlock title="Evolução Mensal" icon={<Calendar className="text-primary" />}>
            <div className="space-y-4">
                {evolutionData.map(item => (
                    <div key={item.month} className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <div className="w-1 h-6 bg-border" />
                            <span className="text-sm text-muted-foreground">{item.month}</span>
                         </div>
                        <span className="font-semibold">{item.performance.toFixed(0)}%</span>
                    </div>
                ))}
            </div>
        </DashboardBlock>
    );
};

const ObjectiveProgressBlock = ({ objectives }: { objectives: Objective[] }) => {
    const getPerformanceColor = (performance) => {
        if (performance >= 90) return "text-green-500";
        if (performance >= 70) return "text-yellow-500";
        return "text-red-500";
    }

    return (
         <DashboardBlock title="Progresso dos Objetivos" icon={<BarChart2 className="text-primary" />}>
            <div className="space-y-5">
                {objectives.map(obj => {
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
                })}
            </div>
        </DashboardBlock>
    )
}

const PendingActionsBlock = ({ actionPlans }: { actionPlans: ActionPlan[] }) => {
    const pendingActions = actionPlans
        .filter(p => p.status !== 'Concluído')
        .sort((a,b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

    const getDaysOverdue = (deadline) => {
        const diff = new Date().getTime() - new Date(deadline).getTime();
        return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    }
    
    return (
        <DashboardBlock title="Ações Pendentes" icon={<ListTodo className="text-primary" />}>
            {pendingActions.length > 0 ? (
                <div className="space-y-4">
                    {pendingActions.map(plan => (
                        <div key={plan.id}>
                             <div className="flex items-start justify-between">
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
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <CheckSquare className="h-10 w-10 mb-4 text-success" />
                    <span>Nenhuma ação pendente!</span>
                </div>
            )}
        </DashboardBlock>
    )
}

export default function DashboardPage() {
    const data = getOrganizationData();
    const allObjectives = data.perspectives.flatMap(p => p.objectives);
    const allKpis = allObjectives.flatMap(o => o.kpis);
    const allActionPlans = allObjectives.flatMap(o => o.actionPlans);
    
    // Top-level stats
    const overallPerformance = allObjectives.length > 0 
        ? allObjectives.reduce((acc, obj) => acc + getObjectivePerformance(obj), 0) / allObjectives.length
        : 0;
    
    const onTargetKpis = allKpis.filter(kpi => getKpiPerformance(kpi) >= 90).length;
    const pendingActions = allActionPlans.filter(p => p.status !== 'Concluído').length;
    const urgentActions = allActionPlans.filter(p => p.priority === 'Alta' && p.status !== 'Concluído').length;

  return (
    <div className="flex flex-col gap-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Visão geral dos seus indicadores estratégicos</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard 
                title="Evolução Geral"
                value={`${overallPerformance.toFixed(0)}%`}
                change="-2%"
                changeColor="text-destructive"
                changeIcon={<TrendingDown className="h-4 w-4" />}
            />
             <StatCard 
                title="Indicadores no Alvo"
                value={`${onTargetKpis}/${allKpis.length}`}
                change={`${(onTargetKpis / allKpis.length * 100).toFixed(0)}%`}
                changeColor="text-success"
                changeIcon={<TrendingUp className="h-4 w-4" />}
            />
             <StatCard 
                title="Pendências Totais"
                value={String(pendingActions)}
                change="Baixo"
                changeColor="text-muted-foreground"
                changeIcon={<TrendingUp className="h-4 w-4" />}

            />
             <StatCard 
                title="Ações Urgentes"
                value={String(urgentActions)}
                change="Poucas"
                 changeColor="text-muted-foreground"
                changeIcon={<TrendingUp className="h-4 w-4" />}
            />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ActionStatusBlock plans={allActionPlans} />
            <PerspectiveProgressBlock perspectives={data.perspectives} />
            <MonthlyEvolutionBlock />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ObjectiveProgressBlock objectives={allObjectives} />
            <PendingActionsBlock actionPlans={allActionPlans} />
        </div>

    </div>
  );
}

const TrendingDown = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
    <polyline points="16 17 22 17 22 11" />
  </svg>
);
