

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getTeamMembers } from '@/lib/firebase/firestore';
import type { TeamMember } from '@/lib/types';
import { Loader2 } from 'lucide-react';


export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTeamMembers().then(data => {
      setTeamMembers(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
     return <div className="flex justify-center items-center h-full"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  }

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
          <Card key={member.id} className="text-center shadow-sm hover:shadow-lg transition-shadow">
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
