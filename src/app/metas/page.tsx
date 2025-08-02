
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMonthlyGoals, getOrganizationData } from "@/lib/data";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react";
import type { KPI } from "@/lib/types";
import { ChartTooltipContent } from "@/components/ui/chart";


export default function GoalsPage() {
  const monthlyGoals = getMonthlyGoals();
  const { perspectives } = getOrganizationData();
  const allKpis = perspectives.flatMap(p => p.objectives).flatMap(o => o.kpis);

  const [selectedKpi, setSelectedKpi] = useState<KPI | undefined>(allKpis[0]);

  const filteredGoals = monthlyGoals.filter(goal => goal.kpiId === selectedKpi?.id);
  
  const chartData = filteredGoals.map(g => ({
    name: g.month,
    meta: g.goal,
    realizado: g.achieved,
  }));

  const formatCurrency = (value: number) => `R$${value.toLocaleString('pt-BR')}`;
  const formatPercentage = (value: number) => `${value}%`;

  const yAxisFormatter = (value: number) => {
    if (selectedKpi?.unit === 'currency') return formatCurrency(value);
    if (selectedKpi?.unit === 'percentage') return formatPercentage(value);
    return value.toLocaleString('pt-BR');
  }


  return (
    <div className="space-y-6">
       <Card>
            <CardHeader>
                <CardTitle>Acompanhamento de Metas</CardTitle>
                <CardDescription>Visualize o progresso mensal das suas metas em relação aos KPIs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                  <Select onValueChange={(kpiId) => setSelectedKpi(allKpis.find(k => k.id === kpiId))} defaultValue={selectedKpi?.id}>
                    <SelectTrigger className="w-full md:w-[300px]">
                      <SelectValue placeholder="Selecione um KPI" />
                    </SelectTrigger>
                    <SelectContent>
                      {allKpis.map(kpi => (
                        <SelectItem key={kpi.id} value={kpi.id}>{kpi.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedKpi && (
                  <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">{selectedKpi.name}</CardTitle>
                        <CardDescription>Unidade: {selectedKpi.unit}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis tickFormatter={yAxisFormatter} />
                                <Tooltip 
                                  content={<ChartTooltipContent 
                                    formatter={(value, name) => (
                                      <div className="flex flex-col">
                                        <span className="capitalize">{name}</span>
                                        <span className="font-bold">{yAxisFormatter(value as number)}</span>
                                      </div>
                                  )}/>} 
                                />
                                <Legend />
                                <Bar dataKey="meta" fill="hsl(var(--muted-foreground) / 0.5)" name="Meta" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="realizado" fill="hsl(var(--primary))" name="Realizado" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}
            </CardContent>
       </Card>
    </div>
  );
}
