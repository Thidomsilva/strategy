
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
  const overallPerformance = performances.length > 0 ? performances.reduce((acc, p) => acc + p, 0) / performances.length : 0;
  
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
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Desempenho Geral</CardTitle>
             <CardDescription>
                Média de atingimento das metas de KPIs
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
            <div className="flex flex-col gap-2 text-sm text-muted-foreground mt-4">
                <div className="flex items-center gap-2"><TrendingUp className="text-success h-4 w-4" /> {performanceStatus.good} KPIs no alvo</div>
                <div className="flex items-center gap-2"><CircleDot className="text-warning h-4 w-4" /> {performanceStatus.medium} KPIs em atenção</div>
                <div className="flex items-center gap-2"><TrendingDown className="text-destructive h-4 w-4" /> {performanceStatus.bad} KPIs críticos</div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Status dos Planos de Ação</CardTitle>
            <CardDescription>Visão geral do andamento das iniciativas estratégicas</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center justify-center gap-6">
             <ChartContainer config={{}} className="min-h-[180px] w-full max-w-[250px]">
                <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                         <Tooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" hideLabel />}
                        />
                        <Pie 
                          data={actionPlanStatusData} 
                          dataKey="value" 
                          nameKey="name" 
                          cx="50%" 
                          cy="50%" 
                          outerRadius={80} 
                          innerRadius={50}
                          labelLine={false}
                        >
                           {actionPlanStatusData.map((entry) => (
                                <Cell key={`cell-${entry.name}`} fill={entry.fill} stroke={entry.fill}/>
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
             </ChartContainer>
             <div className="flex flex-col gap-3">
              {actionPlanStatusData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }}/>
                  <div className="flex justify-between w-full">
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                </div>
              ))}
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader className="pb-2">
                 <CardTitle className="flex items-center gap-3 text-xl"><Target /> Missão</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{data.mission}</p>
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="pb-2">
                 <CardTitle className="flex items-center gap-3 text-xl"><Gem /> Visão</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{data.vision}</p>
            </CardContent>
        </Card>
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
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={perspectivePerformanceData} layout="vertical" margin={{ left: 100 }}>
                <XAxis type="number" hide />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 14 }}
                  width={150}
                />
                 <Tooltip cursor={{ fill: 'hsl(var(--card))' }} content={<ChartTooltipContent hideLabel />} />
                <Bar dataKey="performance" layout="vertical" radius={[4, 4, 0, 0]} barSize={30}>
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
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
