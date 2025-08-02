
"use client";

import { getOrganizationData } from "@/lib/data";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { KPI, Perspective, ActionPlanStatus } from "@/lib/types";
import { Target, Gem, CheckCircle, ListTodo, AlertTriangle, TrendingUp, TrendingDown, CircleDot } from "lucide-react";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

const COLORS = {
  good: "hsl(var(--success))",
  medium: "hsl(var(--warning))",
  bad: "hsl(var(--destructive))",
};

const getKpiPerformance = (kpi: KPI) => kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;

const getPerformanceCategory = (performance: number) => {
  if (performance >= 90) return 'good';
  if (performance >= 70) return 'medium';
  return 'bad';
};

export default function DashboardPage() {
  const data = getOrganizationData();
  const allKpis = data.perspectives.flatMap(p => p.objectives).flatMap(o => o.kpis);
  const allActionPlans = data.perspectives.flatMap(p => p.objectives).flatMap(o => o.actionPlans);

  // Overall Performance
  const performances = allKpis.map(getKpiPerformance);
  const overallPerformance = performances.reduce((acc, p) => acc + p, 0) / performances.length;
  
  const performanceStatus = {
    good: performances.filter(p => getPerformanceCategory(p) === 'good').length,
    medium: performances.filter(p => getPerformanceCategory(p) === 'medium').length,
    bad: performances.filter(p => getPerformanceCategory(p) === 'bad').length,
  };
  
  // Perspective Performance
  const perspectivePerformanceData = data.perspectives.map(p => {
    const perspectiveKpis = p.objectives.flatMap(o => o.kpis);
    const perspectivePerformances = perspectiveKpis.map(getKpiPerformance);
    const average = perspectivePerformances.length > 0 ? perspectivePerformances.reduce((acc, p) => acc + p, 0) / perspectivePerformances.length : 0;
    return { name: p.name, performance: average };
  });

  const chartConfig = {
    performance: {
      label: "Desempenho",
      color: "hsl(var(--primary))",
    },
  };
  
  // Action Plan Status
  const actionPlanStatusData: { name: ActionPlanStatus, value: number, fill: string }[] = [
    { name: 'Concluído', value: allActionPlans.filter(p => p.status === 'Concluído').length, fill: 'hsl(var(--success))' },
    { name: 'Em Progresso', value: allActionPlans.filter(p => p.status === 'Em Progresso').length, fill: 'hsl(var(--primary))' },
    { name: 'Em Espera', value: allActionPlans.filter(p => p.status === 'Em Espera').length, fill: 'hsl(var(--warning))' },
    { name: 'Não Iniciado', value: allActionPlans.filter(p => p.status === 'Não Iniciado').length, fill: 'hsl(var(--muted-foreground))' },
  ].filter(d => d.value > 0);


  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Desempenho Geral dos KPIs</CardTitle>
             <CardDescription>
                Média de atingimento das metas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-end gap-2">
                 <p className="text-5xl font-bold tracking-tighter">{overallPerformance.toFixed(0)}%</p>
             </div>
            <Progress value={overallPerformance} indicatorClassName={
                getPerformanceCategory(overallPerformance) === 'good' ? 'bg-success' : 
                getPerformanceCategory(overallPerformance) === 'medium' ? 'bg-warning' : 'bg-destructive'
            } />
            <div className="flex justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-2"><TrendingUp className="text-success" /> {performanceStatus.good} KPIs no alvo</div>
                <div className="flex items-center gap-2"><CircleDot className="text-warning" /> {performanceStatus.medium} KPIs em atenção</div>
                <div className="flex items-center gap-2"><TrendingDown className="text-destructive" /> {performanceStatus.bad} KPIs críticos</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Planos de Ação</CardTitle>
            <CardDescription>Status das iniciativas estratégicas</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="min-h-[200px] w-full">
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                         <Tooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" hideLabel />}
                        />
                        <Pie data={actionPlanStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                            const RADIAN = Math.PI / 180;
                            const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                            const x = cx + radius * Math.cos(-midAngle * RADIAN);
                            const y = cy + radius * Math.sin(-midAngle * RADIAN);
                            return (
                                <text x={x} y={y} fill="hsl(var(--foreground))" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs">
                                    {`${(percent * 100).toFixed(0)}%`}
                                </text>
                            );
                        }}>
                           {actionPlanStatusData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
             </ChartContainer>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
            <Card className="flex-1">
                <CardHeader className="pb-2">
                     <CardTitle className="flex items-center gap-3 text-xl"><Target /> Missão</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{data.mission}</p>
                </CardContent>
            </Card>
             <Card className="flex-1">
                <CardHeader className="pb-2">
                     <CardTitle className="flex items-center gap-3 text-xl"><Gem /> Visão</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{data.vision}</p>
                </CardContent>
            </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Desempenho por Perspectiva</CardTitle>
          <CardDescription>
            Performance média dos KPIs para cada perspectiva do BSC.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart data={perspectivePerformanceData} accessibilityLayer layout="vertical">
              <XAxis type="number" hide />
              <YAxis 
                type="category" 
                dataKey="name" 
                tickLine={false} 
                axisLine={false} 
                width={150}
              />
               <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              <Bar dataKey="performance" layout="vertical" radius={5}>
                {perspectivePerformanceData.map((entry) => (
                  <Cell 
                    key={entry.name} 
                    fill={
                        getPerformanceCategory(entry.performance) === 'good' ? COLORS.good :
                        getPerformanceCategory(entry.performance) === 'medium' ? COLORS.medium :
                        COLORS.bad
                    } 
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
