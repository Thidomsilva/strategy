
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, TrendingUp, AlertTriangle, ListChecks, Target, BarChart2, Calendar, ListTodo, Check } from 'lucide-react';
import { getOrganizationData } from "@/lib/data";
import { cn } from "@/lib/utils";

const StatCard = ({ title, value, change, icon, changeColor }: { title: string, value: string, change?: string, icon: React.ReactNode, changeColor?: string }) => (
    <Card className="shadow-sm relative pl-4">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-lg"></div>
        <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="text-3xl font-bold">{value}</div>
            {change && <p className={`text-xs mt-1 ${changeColor}`}>{change}</p>}
        </CardContent>
    </Card>
);


const DashboardBlock = ({ title, icon, children, className }: { title: string, icon: React.ReactNode, children: React.ReactNode, className?: string }) => (
    <Card className={cn("shadow-sm", className)}>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                {icon}
                <span>{title}</span>
            </CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
)

export default function DashboardPage() {
    const data = getOrganizationData();
    const allKpis = data.perspectives.flatMap(p => p.objectives).flatMap(o => o.kpis);
    const allActionPlans = data.perspectives.flatMap(p => p.objectives).flatMap(o => o.actionPlans);
    
    const getKpiPerformance = (kpi) => kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
    const performances = allKpis.map(getKpiPerformance);
    const overallPerformance = performances.length > 0 ? performances.reduce((acc, p) => acc + p, 0) / performances.length : 0;

    const onTargetKpis = allKpis.filter(kpi => getKpiPerformance(kpi) >= 90).length;
    const onTargetKpiPercentage = allKpis.length > 0 ? (onTargetKpis / allKpis.length) * 100 : 0;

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
                icon={<TrendingUp />}
                change=" " /* Placeholder for change value */
                changeColor="text-destructive"
            />
             <StatCard 
                title="Indicadores no Alvo"
                value={`${onTargetKpis}/${allKpis.length}`}
                icon={<CheckCircle />}
                change={`~ ${onTargetKpiPercentage.toFixed(0)}%`}
                changeColor="text-success"
            />
             <StatCard 
                title="Pendências Totais"
                value={String(pendingActions)}
                icon={<AlertTriangle />}
                change="Baixo" /* Placeholder for qualitative assessment */
                 changeColor="text-success"
            />
             <StatCard 
                title="Ações Urgentes"
                value={String(urgentActions)}
                icon={<AlertTriangle />}
                change="Nenhuma" /* Placeholder for qualitative assessment */
                changeColor="text-success"
            />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <DashboardBlock title="Status das Ações" icon={<ListChecks />} className="lg:col-span-1">
                 <div className="flex items-center justify-center h-48 text-muted-foreground">
                    {/* Placeholder for Actions Status Chart */}
                    <span>Gráfico de Status das Ações</span>
                </div>
            </DashboardBlock>
            <DashboardBlock title="Progresso por Perspectiva" icon={<Target />} className="lg:col-span-1">
                 <div className="flex items-center justify-center h-48 text-muted-foreground">
                    {/* Placeholder for Perspective Progress Chart */}
                    <span>Gráfico de Progresso por Perspectiva</span>
                </div>
            </DashboardBlock>
            <DashboardBlock title="Evolução Mensal" icon={<Calendar />} className="lg:col-span-1">
                <div className="flex items-center justify-center h-48 text-muted-foreground">
                    <span>Nenhum dado real de evolução mensal encontrado.</span>
                </div>
            </DashboardBlock>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DashboardBlock title="Progresso dos Objetivos" icon={<BarChart2 />}>
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                    {/* Placeholder for Objectives Progress */}
                    <span>Gráfico de Progresso dos Objetivos</span>
                </div>
            </DashboardBlock>
            <DashboardBlock title="Ações Pendentes" icon={<ListTodo />}>
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                    <Check className="h-10 w-10 mb-4 text-success" />
                    <span>Todas as ações estão concluídas!</span>
                </div>
            </DashboardBlock>
        </div>

    </div>
  );
}
