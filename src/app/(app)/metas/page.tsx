

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { getPerspectives, getMonthlyGoals } from "@/lib/firebase/firestore";
import { Target } from "lucide-react";
import GoalsPanel from "./goals-panel";

export default async function GoalsPage() {
    const perspectivesData = await getPerspectives();
    const goalsData = await getMonthlyGoals(); 
    
    const allObjectives = perspectivesData.flatMap(p => p.objectives.map(o => ({...o, perspectiveName: p.name})));

    const initialSelectedObjective = perspectivesData.length > 0 && perspectivesData[0].objectives.length > 0
        ? { ...perspectivesData[0].objectives[0], perspectiveName: perspectivesData[0].name }
        : undefined;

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
                        Painel de Evolução de Metas
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <GoalsPanel 
                        allObjectives={allObjectives}
                        monthlyGoals={goalsData}
                        initialSelectedObjective={initialSelectedObjective}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
