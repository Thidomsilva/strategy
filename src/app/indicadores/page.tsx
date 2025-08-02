
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, BarChart, Target, AlertTriangle, ArrowDown, CalendarIcon } from "lucide-react";
import { getOrganizationData } from '@/lib/data';
import type { KPI } from '@/lib/types';
import KpiCard from '@/components/kpi-card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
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

function AddKpiForm({ onAddKpi }: { onAddKpi: (kpi: KPI) => void }) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [target, setTarget] = useState(0);
    const [current, setCurrent] = useState(0);
    const [unit, setUnit] = useState<KPI['unit']>('number');

    const handleSubmit = () => {
        if (name && target > 0) {
            const newKpi: KPI = {
                id: `kpi-${Date.now()}`,
                name,
                target,
                current,
                unit,
            };
            onAddKpi(newKpi);
            // Reset form
            setName('');
            setTarget(0);
            setCurrent(0);
            setUnit('number');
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
                    <DialogTitle>Adicionar Novo Indicador (KPI)</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome do Indicador</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Receita Mensal" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label htmlFor="current">Valor Atual</Label>
                            <Input id="current" type="number" value={current} onChange={(e) => setCurrent(Number(e.target.value))} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="target">Meta</Label>
                            <Input id="target" type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="unit">Unidade</Label>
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
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit}>Salvar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function IndicadoresPage() {
    const [organizationData, setOrganizationData] = useState(getOrganizationData());
    const [allKpis, setAllKpis] = useState(organizationData.perspectives.flatMap(p => p.objectives).flatMap(o => o.kpis));

    const handleAddKpi = (newKpi: KPI) => {
        // For simplicity, this adds the KPI to the general list, but not to a specific objective.
        // A more complete implementation would require selecting which objective to associate it with.
        setAllKpis(prevKpis => [...prevKpis, newKpi]);
    };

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
                <AddKpiForm onAddKpi={handleAddKpi} />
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
                                <AddKpiForm onAddKpi={handleAddKpi} />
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
