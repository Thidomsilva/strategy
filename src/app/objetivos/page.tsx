

'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPerspectives, getTeamMembers, getSwotData, addObjective, addSwotItem, updateSwotItem, deleteSwotItem } from "@/lib/firebase/firestore";
import type { Perspective, PerspectiveName, Objective as ObjectiveType, SwotItem, TeamMember, SWOT } from '@/lib/types';
import { DollarSign, Users, Workflow, BrainCircuit, Plus, CalendarIcon, Edit, Trash2, Loader2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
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

function AddObjectiveForm({ onAddObjective, perspectives, perspectiveId, trigger, teamMembers }: { onAddObjective: () => void, perspectives: Perspective[], perspectiveId?: Perspective['id'], trigger: React.ReactNode, teamMembers: TeamMember[] }) {
    const { toast } = useToast();
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<ObjectiveType['priority']>('Média');
    const [deadline, setDeadline] = useState<Date | undefined>();
    const [responsible, setResponsible] = useState<string | undefined>();
    const [selectedPerspectiveId, setSelectedPerspectiveId] = useState<Perspective['id'] | undefined>(perspectiveId);
    
    const perspectiveName = perspectives.find(p => p.id === selectedPerspectiveId)?.name;

    const handleSubmit = async () => {
        if (name && deadline && responsible && selectedPerspectiveId) {
            const newObjective: Omit<ObjectiveType, 'id' | 'kpis' | 'actionPlans'> = {
                name,
                description,
                priority,
                deadline: deadline.toISOString(),
                responsible,
            };
            
            try {
                await addObjective(selectedPerspectiveId, newObjective);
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
                if (!perspectiveId) setSelectedPerspectiveId(undefined);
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
                        Todo objetivo deve pertencer a uma perspectiva. {perspectiveName ? `Você está adicionando um objetivo à perspectiva: ${perspectiveName}.` : "Selecione a perspectiva para começar."}
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    {!perspectiveId && (
                         <div className="space-y-2">
                            <Label htmlFor="perspective">Perspectiva *</Label>
                            <Select value={selectedPerspectiveId} onValueChange={(value: Perspective['id']) => setSelectedPerspectiveId(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione a perspectiva" />
                                </SelectTrigger>
                                <SelectContent>
                                    {perspectives.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    )}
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

const PerspectiveCard = ({ perspective, onAddObjective, teamMembers, perspectives }: { perspective: Perspective; onAddObjective: () => void, teamMembers: TeamMember[], perspectives: Perspective[] }) => {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {perspectiveIcons[perspective.name]}
            <span>{perspective.name}</span>
          </div>
          <AddObjectiveForm
            perspectiveId={perspective.id}
            onAddObjective={onAddObjective}
            teamMembers={teamMembers}
            perspectives={perspectives}
            trigger={
              <Button variant="ghost" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Novo Objetivo
              </Button>
            }
          />
        </CardTitle>
      </CardHeader>
      <CardContent>
        {perspective.objectives.length > 0 ? (
          <ul className="space-y-2">
            {perspective.objectives.map((obj) => (
              <li key={obj.id} className="text-sm text-muted-foreground p-2 border rounded-md">{obj.name}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">Nenhum objetivo cadastrado.</p>
        )}
      </CardContent>
    </Card>
  )
}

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

const EditSwotItemForm = ({ item, onUpdate, trigger }: { item: SwotItem, onUpdate: (item: SwotItem) => void, trigger: React.ReactNode }) => {
    const { toast } = useToast();
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState(item.title);

    const handleSubmit = async () => {
        try {
            await updateSwotItem(item.id, { title });
            onUpdate({ ...item, title });
            toast({ title: "Sucesso", description: "Item SWOT atualizado." });
            setOpen(false);
        } catch {
            toast({ title: "Erro", description: "Não foi possível atualizar o item.", variant: 'destructive' });
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Editar Item SWOT</DialogTitle>
                    <DialogDescription>Atualize o título do item.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="swot-title">Título</Label>
                        <Input id="swot-title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancelar</Button></DialogClose>
                    <Button onClick={handleSubmit}>Salvar Alterações</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

const SwotCategoryCard = ({ title, items, colorClass, category, onAddItem, onUpdateItem, onDeleteItem, placeholder }: { title: string, items: SwotItem[], colorClass: string, category: keyof SWOT, onAddItem: (category: keyof SWOT, item: SwotItem) => void, onUpdateItem: (category: keyof SWOT, item: SwotItem) => void, onDeleteItem: (category: keyof SWOT, itemId: string) => void, placeholder: string }) => {
    const [newItemTitle, setNewItemTitle] = useState("");
    const { toast } = useToast();

    const handleSubmit = async () => {
        if (newItemTitle.trim()) {
            try {
                const newItem = { title: newItemTitle, description: "" };
                const newId = await addSwotItem(category, newItem);
                onAddItem(category, { id: newId, ...newItem });
                setNewItemTitle("");
                toast({ title: "Sucesso", description: "Item adicionado à análise SWOT." });
            } catch {
                toast({ title: "Erro", description: "Não foi possível adicionar o item.", variant: 'destructive' });
            }
        }
    }
    
     const handleDelete = async (itemId: string) => {
        try {
            await deleteSwotItem(itemId);
            onDeleteItem(category, itemId);
            toast({ title: "Sucesso", description: "Item removido." });
        } catch {
            toast({ title: "Erro", description: "Não foi possível remover o item.", variant: 'destructive' });
        }
    }


    return (
        <div className="space-y-3">
            <h3 className={`text-lg font-semibold ${colorClass}`}>{title}</h3>
            <Card className="shadow-sm">
                <CardContent className="p-4 space-y-4">
                    <ul className="space-y-2">
                        {items.map(item => (
                            <li key={item.id} className="flex items-center justify-between text-sm p-2 border rounded-md bg-muted/40">
                                <span>{item.title}</span>
                                <div className="flex items-center gap-2">
                                     <EditSwotItemForm
                                        item={item}
                                        onUpdate={(updatedItem) => onUpdateItem(category, updatedItem)}
                                        trigger={
                                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        }
                                    />
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleDelete(item.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                     <div className="flex gap-2">
                        <Input 
                            value={newItemTitle}
                            onChange={(e) => setNewItemTitle(e.target.value)}
                            placeholder={placeholder}
                        />
                        <Button onClick={handleSubmit}>Adicionar</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

const SwotView = () => {
  const [swot, setSwot] = useState<SWOT | null>(null);

  useEffect(() => {
      getSwotData().then(setSwot);
  }, []);

  const handleAddItem = (category: keyof SWOT, item: SwotItem) => {
    setSwot(prevSwot => prevSwot ? ({
        ...prevSwot,
        [category]: [...prevSwot[category], item]
    }) : null);
  }

  const handleUpdateItem = (category: keyof SWOT, updatedItem: SwotItem) => {
    setSwot(prevSwot => prevSwot ? ({
        ...prevSwot,
        [category]: prevSwot[category].map(item => item.id === updatedItem.id ? updatedItem : item)
    }) : null);
  };

  const handleDeleteItem = (category: keyof SWOT, itemId: string) => {
    setSwot(prevSwot => prevSwot ? ({
        ...prevSwot,
        [category]: prevSwot[category].filter(item => item.id !== itemId)
    }) : null);
  };

  if (!swot) {
      return <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  }

  return (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SwotCategoryCard 
                title="Forças" 
                items={swot.strengths} 
                colorClass="text-success"
                category="strengths"
                onAddItem={handleAddItem}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
                placeholder="Adicione uma força..."
            />
            <SwotCategoryCard 
                title="Fraquezas" 
                items={swot.weaknesses}
                colorClass="text-destructive"
                category="weaknesses"
                onAddItem={handleAddItem}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
                placeholder="Adicione uma fraqueza..."
            />
            <SwotCategoryCard 
                title="Oportunidades" 
                items={swot.opportunities}
                colorClass="text-blue-600"
                category="opportunities"
                onAddItem={handleAddItem}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
                placeholder="Adicione uma oportunidade..."
            />
            <SwotCategoryCard 
                title="Ameaças" 
                items={swot.threats}
                colorClass="text-warning"
                category="threats"
                onAddItem={handleAddItem}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
                placeholder="Adicione uma ameaça..."
            />
        </div>
    </div>
  );
}

export default function StrategyPage() {
  const [perspectives, setPerspectives] = useState<Perspective[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
      setLoading(true);
      const [perspectivesData, teamMembersData] = await Promise.all([getPerspectives(), getTeamMembers()]);
      setPerspectives(perspectivesData);
      setTeamMembers(teamMembersData);
      setLoading(false);
  }

  useEffect(() => {
      fetchData();
  }, []);

  const handleObjectiveAdded = () => {
      fetchData(); // Refetch all data when an objective is added
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Estratégia</h1>
          <p className="text-muted-foreground">Defina missão, visão, valores e objetivos estratégicos</p>
        </div>
        <AddObjectiveForm
            onAddObjective={handleObjectiveAdded}
            teamMembers={teamMembers}
            perspectives={perspectives}
            trigger={
                <Button disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                    Novo Objetivo
                </Button>
            }
        />
      </div>

      <Tabs defaultValue="bsc">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
          <TabsTrigger value="fundamentals">Fundamentos</TabsTrigger>
          <TabsTrigger value="bsc">Objetivos BSC</TabsTrigger>
          <TabsTrigger value="swot">Análise SWOT</TabsTrigger>
        </TabsList>

        <TabsContent value="fundamentals" className="mt-4">
          <FundamentosView />
        </TabsContent>

        <TabsContent value="bsc" className="mt-4">
          {loading ? (
             <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {perspectives.map((perspective) => (
                  <PerspectiveCard key={perspective.id} perspective={perspective} onAddObjective={handleObjectiveAdded} teamMembers={teamMembers} perspectives={perspectives} />
                ))}
             </div>
          )}
        </TabsContent>
        
        <TabsContent value="swot" className="mt-4">
            <SwotView />
        </TabsContent>

      </Tabs>
    </div>
  );
}
