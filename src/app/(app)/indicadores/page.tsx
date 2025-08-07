

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, BarChart, Target, AlertTriangle, ArrowDown } from "lucide-react";
import { getPerspectives } from '@/lib/firebase/firestore';
import type { KPI, Objective, Perspective, PerspectiveName } from '@/lib/types';
import KpiCard from '@/components/kpi-card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AddKpiForm from './add-kpi-form';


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


export default async function IndicadoresPage() {
    const perspectives = await getPerspectives();
    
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
