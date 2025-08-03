

"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getPerspectives, getMonthlyGoals } from "@/lib/firebase/firestore";
import type { Objective, Perspective, KPI, MonthlyGoalData } from "@/lib/types";
import { Target, TrendingUp, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const GoalTable = ({ kpi, goals }: { kpi: KPI, goals: MonthlyGoalData[] }) => {
    const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
    
    const formatValue = (value: number | null, unit: KPI['unit']) => {
        if (value === null || value === undefined) return "-";
        switch(unit) {
            case 'currency': return `R$${value.toLocaleString('pt-BR')}`;
            case 'percentage': return `${value}%`;
            case 'days': return `${value} dias`;
            default: return `${value.toLocaleString('pt-BR')} unidades`;
        }
    }

    const getAchievementColor = (percentage: number | null) => {
        if (percentage === null) return "";
        if (percentage >= 100) return "bg-success text-success-foreground";
        if (percentage >= 80) return "bg-yellow-500 text-white";
        return "bg-destructive text-destructive-foreground";
    }

    const calculateTotals = () => {
        const totals = {
            planned: 0,
            achieved: 0,
        };
        goals.forEach(goal => {
            totals.planned += goal.planned || 0;
            totals.achieved += goal.achieved || 0;
        });
        const totalAchievement = totals.planned > 0 ? (totals.achieved / totals.planned) * 100 : 0;
        return { ...totals, achievement: totalAchievement };
    }

    const totals = calculateTotals();

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>{kpi.name}</CardTitle>
                </div>
                <Badge variant="outline">{kpi.unit === 'currency' ? 'R$' : 'Unidades'}</Badge>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase">
                            <tr>
                                <th className="py-3 px-4">Tipo</th>
                                {months.map(m => <th key={m} className="py-3 px-4 text-center">{m}</th>)}
                                <th className="py-3 px-4 text-center">Parcial</th>
                                <th className="py-3 px-4 text-center">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b">
                                <td className="py-3 px-4 font-medium">Planejado</td>
                                {months.map(m => <td key={`plan-${m}`} className="py-3 px-4 text-center">{formatValue(goals.find(g => g.month === m)?.planned ?? null, kpi.unit)}</td>)}
                                 <td className="py-3 px-4 text-center font-bold">{formatValue(totals.achieved, kpi.unit)}</td>
                                <td className="py-3 px-4 text-center font-bold">{formatValue(totals.planned, kpi.unit)}</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-3 px-4 font-medium">Realizado</td>
                                {months.map(m => <td key={`achieved-${m}`} className="py-3 px-4 text-center">{formatValue(goals.find(g => g.month === m)?.achieved ?? null, kpi.unit)}</td>)}
                                <td className="py-3 px-4 text-center font-bold">{formatValue(totals.achieved, kpi.unit)}</td>
                                <td className="py-3 px-4 text-center font-bold">{formatValue(totals.achieved, kpi.unit)}</td>
                            </tr>
                             <tr>
                                <td className="py-3 px-4 font-medium">% Atingimento</td>
                                {months.map(m => {
                                    const goal = goals.find(g => g.month === m);
                                    const achievement = goal && goal.planned && goal.achieved ? (goal.achieved / goal.planned) * 100 : null;
                                    return (
                                        <td key={`achieve-${m}`} className="py-3 px-4 text-center">
                                            {achievement !== null && (
                                                <Badge className={cn("text-xs", getAchievementColor(achievement))}>
                                                    {achievement.toFixed(0)}%
                                                </Badge>
                                            )}
                                        </td>
                                    )
                                })}
                                <td className="py-3 px-4 text-center">
                                     {totals.achievement !== null && (
                                        <Badge className={cn("text-xs", getAchievementColor(totals.achievement))}>
                                            {totals.achievement.toFixed(0)}%
                                        </Badge>
                                    )}
                                </td>
                                 <td className="py-3 px-4 text-center">
                                     {totals.achievement !== null && (
                                        <Badge className={cn("text-xs", getAchievementColor(totals.achievement / (kpi.target > 0 ? (totals.planned / kpi.target) : 1)))}>
                                            {(totals.achievement / (kpi.target > 0 ? (totals.planned / kpi.target) : 1)).toFixed(0)}%
                                        </Badge>
                                    )}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}


export default function GoalsPage() {
    const [monthlyGoals, setMonthlyGoals] = useState<Record<string, MonthlyGoalData[]>>({});
    const [perspectives, setPerspectives] = useState<Perspective[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedObjective, setSelectedObjective] = useState<Objective & { perspectiveName: string } | undefined>(undefined);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const perspectivesData = await getPerspectives();
            const goalsData = getMonthlyGoals(); // This is still mock data
            setPerspectives(perspectivesData);
            setMonthlyGoals(goalsData);
            if (perspectivesData.length > 0 && perspectivesData[0].objectives.length > 0) {
                 setSelectedObjective({
                     ...perspectivesData[0].objectives[0],
                     perspectiveName: perspectivesData[0].name
                 });
            }
            setLoading(false);
        };
        fetchData();
    }, []);
    
    if (loading) {
        return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
    }

    const allObjectives = perspectives.flatMap(p => p.objectives.map(o => ({...o, perspectiveName: p.name})));

    const handleObjectiveChange = (objectiveId: string) => {
        setSelectedObjective(allObjectives.find(o => o.id === objectiveId));
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Evolução de Metas</h1>
                <p className="text-muted-foreground">Acompanhe o progresso mensal dos seus indicadores estratégicos</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Target className="h-6 w-6" />
                        Selecionar Objetivo Estratégico
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <Select onValueChange={handleObjectiveChange} defaultValue={selectedObjective?.id}>
                            <SelectTrigger className="w-full md:w-[350px]">
                                <SelectValue placeholder="Selecione um objetivo" />
                            </SelectTrigger>
                            <SelectContent>
                                {allObjectives.map(obj => (
                                    <SelectItem key={obj.id} value={obj.id}>
                                        <div className="flex flex-col">
                                            <span>{obj.name}</span>
                                            <span className="text-xs text-muted-foreground">{obj.perspectiveName}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {selectedObjective && (
                           <div className="flex flex-wrap gap-2">
                             {selectedObjective.actionPlans.map(plan => (
                                <Badge key={plan.id} variant="secondary">{plan.name}</Badge>
                            ))}
                           </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {selectedObjective && (
                <div className="space-y-6">
                    <div>
                        <h2 className="text-2xl font-bold">Painel de Evolução de Metas</h2>
                        <p className="text-muted-foreground">Objetivo: {selectedObjective.name}</p>
                    </div>
                    
                    {selectedObjective.kpis.map(kpi => {
                        const kpiGoals = monthlyGoals[kpi.id] || [];
                        return <GoalTable key={kpi.id} kpi={kpi} goals={kpiGoals} />;
                    })}

                    {selectedObjective.kpis.length === 0 && (
                        <div className="flex flex-col items-center justify-center text-center p-8 border rounded-md">
                            <TrendingUp className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="font-semibold">Nenhum KPI associado a este objetivo.</p>
                            <p className="text-sm text-muted-foreground">Adicione KPIs na página de Objetivos para começar a acompanhar as metas.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
