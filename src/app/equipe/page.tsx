
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teamMembers = [
  { name: 'Ana Oliveira', role: 'CEO', avatar: '/avatars/01.png', initial: 'AO' },
  { name: 'Carlos Pereira', role: 'CTO', avatar: '/avatars/02.png', initial: 'CP' },
  { name: 'Maria Silva', role: 'Marketing Lead', avatar: '/avatars/03.png', initial: 'MS' },
  { name: 'João Santos', role: 'Head de Vendas', avatar: '/avatars/04.png', initial: 'JS' },
  { name: 'Sofia Costa', role: 'Desenvolvedora Sênior', avatar: '/avatars/05.png', initial: 'SC' },
  { name: 'Miguel Almeida', role: 'Designer de Produto', avatar: '/avatars/06.png', initial: 'MA' },
];

export default function TeamPage() {
  return (
    <div className="space-y-6">
       <Card>
            <CardHeader>
                <CardTitle>Nossa Equipe</CardTitle>
                <CardDescription>
                    Conheça os profissionais que impulsionam nossa empresa.
                </CardDescription>
            </CardHeader>
        </Card>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {teamMembers.map((member) => (
          <Card key={member.name} className="text-center shadow-sm hover:shadow-lg transition-shadow">
            <CardContent className="flex flex-col items-center p-6">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={`https://placehold.co/128x128.png`} alt={member.name} data-ai-hint="profile picture" />
                <AvatarFallback>{member.initial}</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
