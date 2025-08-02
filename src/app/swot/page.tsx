import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSwotData } from "@/lib/data";
import type { SwotItem } from "@/lib/types";
import { Check, Lightbulb, ThumbsDown, ThumbsUp } from "lucide-react";

const SwotCategoryCard = ({ title, items, icon, colorClass }: { title: string, items: SwotItem[], icon: React.ReactNode, colorClass: string }) => (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
            <CardTitle className="flex items-center gap-3">
                <span className={colorClass}>{icon}</span>
                {title}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="space-y-3">
                {items.map(item => (
                    <li key={item.id}>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                    </li>
                ))}
            </ul>
        </CardContent>
    </Card>
)


export default function SwotPage() {
  const swot = getSwotData();

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Análise SWOT</CardTitle>
                <CardDescription>
                    Identifique as Forças, Fraquezas, Oportunidades e Ameaças para fundamentar seu planejamento estratégico.
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SwotCategoryCard 
                title="Forças" 
                items={swot.strengths} 
                icon={<ThumbsUp />} 
                colorClass="text-success"
            />
            <SwotCategoryCard 
                title="Fraquezas" 
                items={swot.weaknesses}
                icon={<ThumbsDown />}
                colorClass="text-destructive"
            />
            <SwotCategoryCard 
                title="Oportunidades" 
                items={swot.opportunities}
                icon={<Lightbulb />}
                colorClass="text-warning"
            />
            <SwotCategoryCard 
                title="Ameaças" 
                items={swot.threats}
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>}
                colorClass="text-orange-600"
            />
        </div>
    </div>
  );
}
