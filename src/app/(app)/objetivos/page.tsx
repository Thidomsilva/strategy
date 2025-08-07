
import { getPerspectives, getTeamMembers } from "@/lib/firebase/firestore";
import StrategyView from "./strategy-view";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import SeedingButton from "@/components/seeding-button";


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
