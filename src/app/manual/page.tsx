
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ManualPage() {
  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Manual do Sistema</CardTitle>
                <CardDescription>
                    Encontre respostas para as perguntas mais frequentes sobre o sistema de gestão estratégica.
                </CardDescription>
            </CardHeader>
        </Card>

        <Card>
            <CardContent className="p-6">
                <Accordion type="multiple" className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>O que é o Balanced Scorecard (BSC)?</AccordionTrigger>
                        <AccordionContent className="space-y-2">
                           <p>O Balanced Scorecard (BSC) é uma metodologia de gestão estratégica que permite medir e gerenciar o desempenho de uma organização sob quatro perspectivas: Financeira, Cliente, Processos Internos e Aprendizado e Crescimento.</p>
                           <p>Ele traduz a visão e a estratégia da empresa em um conjunto de indicadores de desempenho que direcionam o comportamento e as decisões.</p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger>Como preencher a Análise SWOT?</AccordionTrigger>
                        <AccordionContent>
                            Na página de Análise SWOT, você encontrará quatro seções: Forças, Fraquezas, Oportunidades e Ameaças. Para adicionar um novo item, clique no ícone de "+" no canto do card correspondente, preencha o título e a descrição e salve.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger>Para que serve o Mapa Estratégico?</AccordionTrigger>
                        <AccordionContent>
                            O Mapa Estratégico oferece uma representação visual de como os objetivos estratégicos da sua empresa se conectam através das quatro perspectivas do BSC. Ele ajuda a comunicar a estratégia de forma clara e a garantir que todos os esforços estejam alinhados.
                        </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-4">
                        <AccordionTrigger>Como acompanho os Planos de Ação?</AccordionTrigger>
                        <AccordionContent>
                            Você pode visualizar os planos de ação na página "Objetivos e KPIs", dentro de cada objetivo, ou na página "Planos de Ação", onde eles são agrupados por departamento. O status, a prioridade e o prazo de cada plano podem ser facilmente identificados.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
    </div>
  );
}
