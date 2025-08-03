

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle, XCircle, ChevronRight, FileText } from "lucide-react";

const FeatureListItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-center gap-2">
    <ChevronRight className="h-4 w-4 text-primary" />
    <span>{children}</span>
  </li>
);

const BestPracticeItem = ({ children, isDo }: { children: React.ReactNode, isDo: boolean }) => (
  <li className="flex items-start gap-2">
    {isDo ? <CheckCircle className="h-5 w-5 text-success mt-0.5 shrink-0" /> : <XCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />}
    <span>{children}</span>
  </li>
);

export default function ManualPage() {
  return (
    <div className="space-y-8">
        <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="flex items-center gap-3 text-3xl">
                    <FileText className="h-8 w-8" />
                    Manual do Sistema
                </CardTitle>
                <CardDescription className="text-base">
                    Guia completo para utilização do BSC Manager
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                 <Card>
                    <CardHeader>
                        <CardTitle>Encadeamento Lógico do BSC</CardTitle>
                        <CardDescription>O Balanced Scorecard segue uma estrutura hierárquica onde cada elemento depende do anterior. É fundamental seguir essa ordem para garantir a efetividade do sistema:</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ol className="list-decimal list-inside space-y-2 text-muted-foreground font-medium">
                            <li>Perspectiva</li>
                            <li>Objetivo Estratégico</li>
                            <li>Indicadores</li>
                            <li>Planos de Ação</li>
                            <li>Tarefas</li>
                        </ol>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Passo a Passo</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="font-semibold text-lg">Passo 01: Perspectivas do BSC</AccordionTrigger>
                                <AccordionContent className="space-y-3 pt-2">
                                   <p>As 4 perspectivas fundamentais do Balanced Scorecard</p>
                                   <ul className="space-y-2 pl-2">
                                       <FeatureListItem><span className="font-semibold">Financeira:</span> Resultados financeiros e valor para acionistas</FeatureListItem>
                                       <FeatureListItem><span className="font-semibold">Clientes:</span> Satisfação, retenção e aquisição de clientes</FeatureListItem>
                                       <FeatureListItem><span className="font-semibold">Processos Internos:</span> Eficiência operacional e qualidade</FeatureListItem>
                                       <FeatureListItem><span className="font-semibold">Aprendizado e Crescimento:</span> Capacitação e inovação</FeatureListItem>
                                   </ul>
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-2">
                                <AccordionTrigger className="font-semibold text-lg">Passo 02: Objetivos Estratégicos</AccordionTrigger>
                                <AccordionContent className="space-y-3 pt-2">
                                   <p>Defina objetivos claros para cada perspectiva</p>
                                   <ul className="space-y-2 pl-2">
                                       <FeatureListItem>Cada objetivo deve estar vinculado a uma perspectiva</FeatureListItem>
                                       <FeatureListItem>Objetivos devem ser específicos e mensuráveis</FeatureListItem>
                                       <FeatureListItem>Conecte objetivos de diferentes perspectivas</FeatureListItem>
                                       <FeatureListItem>Máximo de 2-3 objetivos por perspectiva</FeatureListItem>
                                   </ul>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger className="font-semibold text-lg">Passo 03: Indicadores (KPIs)</AccordionTrigger>
                                <AccordionContent className="space-y-3 pt-2">
                                    <p>Crie indicadores para medir cada objetivo</p>
                                    <ul className="space-y-2 pl-2">
                                       <FeatureListItem>Cada objetivo deve ter 1-3 indicadores</FeatureListItem>
                                       <FeatureListItem>Defina metas claras e realizáveis</FeatureListItem>
                                       <FeatureListItem>Configure frequência de medição</FeatureListItem>
                                       <FeatureListItem>Estabeleça metas mensais quando aplicável</FeatureListItem>
                                   </ul>
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-4">
                                <AccordionTrigger className="font-semibold text-lg">Passo 04: Planos de Ação</AccordionTrigger>
                                <AccordionContent className="space-y-3 pt-2">
                                    <p>Desenvolva ações para atingir os objetivos</p>
                                     <ul className="space-y-2 pl-2">
                                       <FeatureListItem>Cada objetivo pode ter múltiplos planos de ação</FeatureListItem>
                                       <FeatureListItem>Defina responsáveis e prazos</FeatureListItem>
                                       <FeatureListItem>Estabeleça prioridades</FeatureListItem>
                                       <FeatureListItem>Vincule ao setor responsável</FeatureListItem>
                                   </ul>
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-5">
                                <AccordionTrigger className="font-semibold text-lg">Passo 05: Tarefas</AccordionTrigger>
                                <AccordionContent className="space-y-3 pt-2">
                                    <p>Detalhe as tarefas específicas de cada plano</p>
                                    <ul className="space-y-2 pl-2">
                                       <FeatureListItem>Cada plano de ação deve ter tarefas específicas</FeatureListItem>
                                       <FeatureListItem>Tarefas devem ser executáveis e mensuráveis</FeatureListItem>
                                       <FeatureListItem>Acompanhe o progresso de execução</FeatureListItem>
                                       <FeatureListItem>Marque tarefas como concluídas</FeatureListItem>
                                   </ul>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Dicas Importantes</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold">Ordem de Criação</h4>
                            <p className="text-sm text-muted-foreground">Sempre siga a sequência: Perspectiva → Objetivo → Indicador → Plano de Ação → Tarefa</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Conectividade</h4>
                            <p className="text-sm text-muted-foreground">Todos os elementos devem estar conectados. Um indicador sem objetivo não faz sentido.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Monitoramento</h4>
                            <p className="text-sm text-muted-foreground">Use a evolução mensal para acompanhar o progresso dos indicadores.</p>
                        </div>
                         <div>
                            <h4 className="font-semibold">Ações Corretivas</h4>
                            <p className="text-sm text-muted-foreground">Quando indicadores estão fora da meta, crie novos planos de ação.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-8">
                 <Card>
                    <CardHeader>
                        <CardTitle>Funcionalidades do Sistema</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            <FeatureListItem><span className="font-semibold">Dashboard:</span> Visão geral de todos os indicadores e status</FeatureListItem>
                            <FeatureListItem><span className="font-semibold">Estratégia:</span> Defina missão, visão, valores e objetivos</FeatureListItem>
                            <FeatureListItem><span className="font-semibold">Indicadores:</span> Crie e monitore KPIs com metas mensais</FeatureListItem>
                            <FeatureListItem><span className="font-semibold">Evolução de Metas:</span> Acompanhe o progresso mensal dos indicadores</FeatureListItem>
                            <FeatureListItem><span className="font-semibold">Setores:</span> Organize por departamentos e áreas</FeatureListItem>
                            <FeatureListItem><span className="font-semibold">Planos de Ação:</span> Gerencie ações estratégicas e tarefas</FeatureListItem>
                            <FeatureListItem><span className="font-semibold">Equipe:</span> Gestão de responsáveis e colaboradores</FeatureListItem>
                        </ul>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Melhores Práticas</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2 text-success">
                                <CheckCircle className="h-5 w-5" />
                                Faça
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground pl-2">
                                <BestPracticeItem isDo>Defina poucos objetivos, mas bem estruturados</BestPracticeItem>
                                <BestPracticeItem isDo>Mantenha indicadores simples e mensuráveis</BestPracticeItem>
                                <BestPracticeItem isDo>Atualize dados regularmente</BestPracticeItem>
                                <BestPracticeItem isDo>Revise metas periodicamente</BestPracticeItem>
                                <BestPracticeItem isDo>Conecte objetivos entre perspectivas</BestPracticeItem>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold flex items-center gap-2 mb-2 text-destructive">
                                <XCircle className="h-5 w-5" />
                                Evite
                            </h4>
                            <ul className="space-y-2 text-sm text-muted-foreground pl-2">
                                <BestPracticeItem isDo={false}>Criar muitos objetivos por perspectiva</BestPracticeItem>
                                <BestPracticeItem isDo={false}>Indicadores complexos ou difíceis de medir</BestPracticeItem>
                                <BestPracticeItem isDo={false}>Planos de ação sem responsáveis definidos</BestPracticeItem>
                                <BestPracticeItem isDo={false}>Metas irrealistas ou muito fáceis</BestPracticeItem>
                                <BestPracticeItem isDo={false}>Elementos desconectados da estratégia</BestPracticeItem>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
