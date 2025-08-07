
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPerspectives, getTeamMembers, addObjective } from "@/lib/firebase/firestore";
import type { Perspective, PerspectiveName, Objective as ObjectiveType, TeamMember } from '@/lib/types';
import { DollarSign, Users, Workflow, BrainCircuit, Plus, CalendarIcon, Loader2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
  Financeira: <DollarSign className="h-6 w-6 text-primary" />,
  Cliente: <Users className="h-6 w-6 text-primary" />,
  'Processos Internos': <Workflow className="h-6 w-6 text-primary" />,
  'Aprendizado e Crescimento': <BrainCircuit className="h-6 w-6 text-primary" />,
};

function AddObjectiveForm({ onAddObjective, perspective, teamMembers, trigger }: { onAddObjective: () => void, perspective: Perspective, teamMembers: TeamMember[], trigger: React.ReactNode }) {
    const { toast } = useToast();
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<ObjectiveType['priority']>('Média');
    const [deadline, setDeadline] = useState<Date | undefined>();
    const [responsible, setResponsible] = useState<string | undefined>();
    
    const handleSubmit = async () => {
        if (name && deadline && responsible && perspective.id) {
            const newObjective: Omit<ObjectiveType, 'id' | 'kpis' | 'actionPlans'> = {
                name,
                description,
                priority,
                deadline: deadline.toISOString(),
                responsible,
            };
            
            try {
                await addObjective(perspective.id, newObjective);
                toast({
                    title: "Sucesso!",
                    description: "Novo objetivo estratégico criado.",
                });
                onAddObjective(); // Callback to refresh data
                // Reset form
                setName('');
                setDescription('');
                setPriority('Média');
                setDeadline(undefined);
                setResponsible(undefined);
                setOpen(false);
            } catch (error) {
                toast({
                    title: "Erro",
                    description: "Não foi possível criar o objetivo.",
                    variant: "destructive"
                });
            }
        } else {
             toast({
                title: "Campos obrigatórios",
                description: "Por favor, preencha todos os campos obrigatórios (*).",
                variant: "destructive"
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Plus className="h-5 w-5" /> Novo Objetivo Estratégico
                    </DialogTitle>
                    <DialogDescription>
                        Você está adicionando um objetivo para a perspectiva: <strong className="text-foreground">{perspective.name}</strong>.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome do Objetivo *</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Aumentar receita em 20%" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="description">Descrição</Label>
                        <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descreva detalhes do objetivo, metas específicas e como será medido..." />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="priority">Prioridade</Label>
                             <Select value={priority} onValueChange={(value: ObjectiveType['priority']) => setPriority(value)}>
                                <SelectTrigger id="priority">
                                    <SelectValue placeholder="Selecione a prioridade" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Alta">Alta</SelectItem>
                                    <SelectItem value="Média">Média</SelectItem>
                                    <SelectItem value="Baixa">Baixa</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="deadline">Prazo *</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !deadline && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {deadline ? format(deadline, "PPP") : <span>dd/mm/aaaa</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={deadline}
                                        onSelect={setDeadline}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="responsible">Responsável *</Label>
                        <Select value={responsible} onValueChange={setResponsible}>
                            <SelectTrigger id="responsible">
                                <SelectValue placeholder="Selecione um responsável" />
                            </SelectTrigger>
                            <SelectContent>
                                {teamMembers.map(member => (
                                    <SelectItem key={member.id} value={member.name}>{member.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit}>
                      <Plus className="mr-2 h-4 w-4" /> Criar Objetivo
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

const PerspectiveCard = ({ perspective, teamMembers, onObjectiveAdded }: { perspective: Perspective; teamMembers: TeamMember[], onObjectiveAdded: () => void }) => {
  return (
    <Card className="shadow-sm flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {perspectiveIcons[perspective.name]}
            <span>{perspective.name}</span>
          </div>
           <AddObjectiveForm 
                perspective={perspective}
                teamMembers={teamMembers}
                onAddObjective={onObjectiveAdded}
                trigger={
                    <Button variant="ghost" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Novo Objetivo
                    </Button>
                }
            />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        {perspective.objectives.length > 0 ? (
          <ul className="space-y-2">
            {perspective.objectives.map((obj) => (
              <li key={obj.id} className="text-sm text-muted-foreground p-2 border rounded-md">{obj.name}</li>
            ))}
          </ul>
        ) : (
          <div className="text-sm text-muted-foreground text-center h-full flex items-center justify-center">
            <p>Nenhum objetivo cadastrado.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function StrategyView({ initialPerspectives, initialTeamMembers }: { initialPerspectives: Perspective[], initialTeamMembers: TeamMember[] }) {
  const [perspectives, setPerspectives] = useState<Perspective[]>(initialPerspectives);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
      setLoading(true);
      const [perspectivesData, teamMembersData] = await Promise.all([getPerspectives(), getTeamMembers()]);
      setPerspectives(perspectivesData);
      setTeamMembers(teamMembersData);
      setLoading(false);
  }

  const handleObjectiveAdded = () => {
      fetchData(); // Refetch all data when an objective is added
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Objetivos BSC</h1>
          <p className="text-muted-foreground">Defina e gerencie os objetivos estratégicos para cada perspectiva do Balanced Scorecard.</p>
        </div>
      </div>

       {loading ? (
          <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
       ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {perspectives.map((perspective) => (
               <PerspectiveCard 
                 key={perspective.id} 
                 perspective={perspective} 
                 teamMembers={teamMembers}
                 onObjectiveAdded={handleObjectiveAdded}
               />
             ))}
          </div>
       )}
    </div>
  );
}
