

'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, BarChart, Target, AlertTriangle, ArrowDown, Loader2 } from "lucide-react";
import { getPerspectives } from '@/lib/firebase/firestore';
import type { KPI, Objective, Perspective, PerspectiveName } from '@/lib/types';
import KpiCard from '@/components/kpi-card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const KpiStatCard = ({ title, value, icon, colorClass }: { title: string; value: number; icon: React.ReactNode, colorClass?: string }) => (
  <Card className="shadow-sm">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className={colorClass}>{icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

const getKpiStatus = (kpi: KPI) => {
    const performance = kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
    if (performance >= 90) return 'onTarget';
    if (performance >= 70) return 'attention';
    return 'critical';
}

function AddKpiForm({ objectives, onAddKpi }: { objectives: (Objective & { perspectiveName: PerspectiveName })[], onAddKpi: (objectiveId: string, kpi: KPI) => void }) {
    const [open, setOpen] = useState(false);
    const [objectiveId, setObjectiveId] = useState<string | undefined>();
    const [name, setName] = useState("");
    const [unit, setUnit] = useState<KPI['unit']>('number');
    const [frequency, setFrequency] = useState("Mensal");
    const [target, setTarget] = useState(0);
    const [current, setCurrent] = useState(0);

    const handleSubmit = () => {
        if (name && objectiveId && target > 0) {
            const newKpi: KPI = {
                id: `kpi-${Date.now()}`,
                name,
                target,
                current,
                unit,
                // frequency is not part of the KPI type, so we won't add it for now
            };
            // onAddKpi(objectiveId, newKpi); // Firestore logic to be added
            // Reset form
            setObjectiveId(undefined);
            setName('');
            setUnit('number');
            setFrequency('Mensal');
            setTarget(0);
            setCurrent(0);
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Indicador
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Novo Indicador</DialogTitle>
                    <DialogDescription>
                        Crie um novo Key Performance Indicator (KPI) para monitorar um objetivo.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                     <div className="space-y-2">
                        <Label htmlFor="objective">Objetivo Estratégico *</Label>
                        <Select value={objectiveId} onValueChange={setObjectiveId}>
                            <SelectTrigger id="objective">
                                <SelectValue placeholder="Selecione um objetivo" />
                            </SelectTrigger>
                            <SelectContent>
                                {objectives.map(obj => (
                                    <SelectItem key={obj.id} value={obj.id}>
                                        <div className="flex flex-col">
                                            <span>{obj.name}</span>
                                            <span className="text-xs text-muted-foreground">{obj.perspectiveName}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome do Indicador *</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Receita Mensal Recorrente" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                             <Label htmlFor="unit">Unidade *</Label>
                             <Select value={unit} onValueChange={(value: KPI['unit']) => setUnit(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione a unidade" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="number">Número</SelectItem>
                                    <SelectItem value="currency">Moeda (R$)</SelectItem>
                                    <SelectItem value="percentage">Porcentagem (%)</SelectItem>
                                    <SelectItem value="days">Dias</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="frequency">Frequência</Label>
                             <Select value={frequency} onValueChange={setFrequency}>
                                <SelectTrigger id="frequency">
                                    <SelectValue placeholder="Selecione a frequência" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Diária">Diária</SelectItem>
                                    <SelectItem value="Semanal">Semanal</SelectItem>
                                    <SelectItem value="Mensal">Mensal</SelectItem>
                                    <SelectItem value="Trimestral">Trimestral</SelectItem>
                                    <SelectItem value="Anual">Anual</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="target">Meta *</Label>
                            <Input id="target" type="number" placeholder="Valor da meta" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="current">Valor Atual</Label>
                            <Input id="current" type="number" placeholder="Valor atual (opcional)" value={current} onChange={(e) => setCurrent(Number(e.target.value))} />
                        </div>
                    </div>
                     <p className="text-sm text-muted-foreground pt-2">
                        * A funcionalidade de salvar ainda não está implementada.
                     </p>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit} disabled>Criar Indicador (Em Breve)</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function IndicadoresPage() {
    const [perspectives, setPerspectives] = useState<Perspective[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getPerspectives().then(data => {
            setPerspectives(data);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
    }

    const allObjectives = perspectives.flatMap(p => 
        p.objectives.map(o => ({...o, perspectiveName: p.name}))
    );
    
    const allKpis = allObjectives.flatMap(o => o.kpis);

    const onTargetKpis = allKpis.filter(kpi => getKpiStatus(kpi) === 'onTarget').length;
    const attentionKpis = allKpis.filter(kpi => getKpiStatus(kpi) === 'attention').length;
    const criticalKpis = allKpis.filter(kpi => getKpiStatus(kpi) === 'critical').length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                <h1 className="text-3xl font-bold tracking-tight">Indicadores</h1>
                <p className="text-muted-foreground">Monitore e gerencie seus KPIs estratégicos</p>
                </div>
                <AddKpiForm objectives={allObjectives} onAddKpi={() => {}} />
            </div>

            <Tabs defaultValue="overview">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                    <TabsTrigger value="monthly">Evolução Mensal</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="mt-4">
                     <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <KpiStatCard title="Total de Indicadores" value={allKpis.length} icon={<BarChart className="h-4 w-4 text-muted-foreground" />} />
                        <KpiStatCard title="No Alvo" value={onTargetKpis} icon={<Target className="h-4 w-4" />} colorClass="text-success" />
                        <KpiStatCard title="Atenção" value={attentionKpis} icon={<AlertTriangle className="h-4 w-4" />} colorClass="text-warning" />
                        <KpiStatCard title="Críticos" value={criticalKpis} icon={<ArrowDown className="h-4 w-4" />} colorClass="text-destructive" />
                    </div>
                     <div className="mt-6">
                        {allKpis.length > 0 ? (
                             <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                {allKpis.map(kpi => <KpiCard key={kpi.id} kpi={kpi} />)}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center rounded-md border border-dashed py-24 text-center">
                                <p className="text-muted-foreground">Nenhum indicador para exibir na visão geral.</p>
                                <div className="mt-4">
                                    <AddKpiForm objectives={allObjectives} onAddKpi={() => {}} />
                                </div>
                            </div>
                        )}
                    </div>
                </TabsContent>
                <TabsContent value="monthly" className="mt-4">
                     <div className="flex flex-col items-center justify-center rounded-md border border-dashed py-24 text-center">
                        <p className="text-muted-foreground">Selecione um indicador para ver sua evolução mensal.</p>
                    </div>
                </TabsContent>
            </Tabs>

        </div>
    )
}
