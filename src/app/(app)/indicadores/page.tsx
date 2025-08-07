

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, BarChart, Target, AlertTriangle, ArrowDown, ExternalLink } from "lucide-react";
import { getPerspectives } from '@/lib/firebase/firestore';
import type { KPI, Objective, Perspective } from '@/lib/types';
import KpiCard from '@/components/kpi-card';
import AddKpiForm from './add-kpi-form';
import SeedingButton from "@/components/seeding-button";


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


export default async function IndicadoresPage() {
    try {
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
                                        <AddKpiForm objectives={allObjectives} onAddKpi={() => {}}/>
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
                    <p>Ocorreu um erro ao carregar os dados dos indicadores.</p>
                    <pre className="mt-4 p-4 bg-muted rounded-md text-xs overflow-auto">
                        {error.message}
                    </pre>
                </CardContent>
            </Card>
        )
    }
}
