
import { getPerspectives, getTeamMembers } from "@/lib/firebase/firestore";
import StrategyView from "./strategy-view";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SeedingButton from "@/components/seeding-button";
import FirestoreNotEnabledError from "@/components/firestore-not-enabled-error";


export default async function StrategyPage() {
  try {
    // Fetch data on the server
    const perspectivesData = await getPerspectives();
    const teamMembersData = await getTeamMembers();

    return (
      <StrategyView
        initialPerspectives={perspectivesData}
        initialTeamMembers={teamMembersData}
      />
    );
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
                <p>Ocorreu um erro ao carregar os dados da estratégia.</p>
                <pre className="mt-4 p-4 bg-muted rounded-md text-xs overflow-auto">
                    {error.message}
                </pre>
            </CardContent>
        </Card>
    )
  }
}
