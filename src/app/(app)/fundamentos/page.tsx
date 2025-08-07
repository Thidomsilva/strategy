
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const FundamentosView = () => (
    <Card>
        <CardHeader>
            <CardTitle>Fundamentos</CardTitle>
            <CardDescription>Missão, Visão e Valores da organização.</CardDescription>
        </CardHeader>
        <CardContent>
             <p className="text-sm text-muted-foreground">Em construção.</p>
        </CardContent>
    </Card>
)

export default function FundamentosPage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fundamentos</h1>
          <p className="text-muted-foreground">Defina a Missão, Visão e Valores da sua organização.</p>
        </div>
      </div>
      <FundamentosView />
    </div>
  );
}
