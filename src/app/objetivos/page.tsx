
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getOrganizationData, getSwotData } from "@/lib/data";
import type { Perspective, PerspectiveName, Objective as ObjectiveType, SwotItem, TeamMember } from '@/lib/types';
import { DollarSign, Users, Workflow, BrainCircuit, Plus, CalendarIcon, Edit, Trash2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';


const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
  Financeira: <DollarSign className="h-6 w-6 text-primary" />,
  Cliente: <Users className="h-6 w-6 text-primary" />,
  'Processos Internos': <Workflow className="h-6 w-6 text-primary" />,
  'Aprendizado e Crescimento': <BrainCircuit className="h-6 w-6 text-primary" />,
};

function AddObjectiveForm({ onAddObjective, perspectiveName, trigger, teamMembers }: { onAddObjective: (perspectiveName: PerspectiveName, objective: ObjectiveType) => void, perspectiveName?: PerspectiveName, trigger: React.ReactNode, teamMembers: TeamMember[] }) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<ObjectiveType['priority']>('Média');
    const [deadline, setDeadline] = useState<Date | undefined>();
    const [responsible, setResponsible] = useState<string | undefined>();
    const [perspective, setPerspective] = useState<PerspectiveName>(perspectiveName || 'Financeira');

    const handleSubmit = () => {
        if (name && deadline && responsible) {
            const newObjective: ObjectiveType = {
                id: `obj-${Date.now()}`,
                name,
                description,
                priority,
                deadline: deadline.toISOString(),
                responsible,
                kpis: [],
                actionPlans: [],
            };
            onAddObjective(perspective, newObjective);
            // Reset form
            setName('');
            setDescription('');
            setPriority('Média');
            setDeadline(undefined);
            setResponsible(undefined);
            setOpen(false);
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
                    <CardDescription>Adicione um novo objetivo para a perspectiva <span className="font-semibold text-primary">{perspectiveName || perspective}</span></CardDescription>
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
                     {!perspectiveName && (
                         <div className="space-y-2">
                            <Label htmlFor="perspective">Perspectiva</Label>
                            <Select value={perspective} onValueChange={(value: PerspectiveName) => setPerspective(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione a perspectiva" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Financeira">Financeira</SelectItem>
                                    <SelectItem value="Cliente">Cliente</SelectItem>
                                    <SelectItem value="Processos Internos">Processos Internos</SelectItem>
                                    <SelectItem value="Aprendizado e Crescimento">Aprendizado e Crescimento</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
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
                                        {deadline ? format(deadline, "PPP", { timeZone: 'UTC' }) : <span>dd/mm/aaaa</span>}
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
                                    <SelectItem key={member.name} value={member.name}>{member.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">Carregando usuários...</p>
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

const PerspectiveCard = ({ perspective, onAddObjective, teamMembers }: { perspective: Perspective; onAddObjective: (perspectiveName: PerspectiveName, objective: ObjectiveType) => void, teamMembers: TeamMember[] }) => {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {perspectiveIcons[perspective.name]}
            <span>{perspective.name}</span>
          </div>
          <AddObjectiveForm
            perspectiveName={perspective.name}
            onAddObjective={onAddObjective}
            teamMembers={teamMembers}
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
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState(item.title);

    const handleSubmit = () => {
        onUpdate({ ...item, title });
        setOpen(false);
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

const SwotCategoryCard = ({ title, items, colorClass, category, onAddItem, onUpdateItem, onDeleteItem, placeholder }: { title: string, items: SwotItem[], colorClass: string, category: keyof ReturnType<typeof getSwotData>, onAddItem: (category: keyof ReturnType<typeof getSwotData>, item: SwotItem) => void, onUpdateItem: (category: keyof ReturnType<typeof getSwotData>, item: SwotItem) => void, onDeleteItem: (category: keyof ReturnType<typeof getSwotData>, itemId: string) => void, placeholder: string }) => {
    const [newItemTitle, setNewItemTitle] = useState("");

    const handleSubmit = () => {
        if (newItemTitle.trim()) {
            onAddItem(category, {
                id: `${category}-${Date.now()}`,
                title: newItemTitle,
                description: "", 
            });
            setNewItemTitle("");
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
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onDeleteItem(category, item.id)}>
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
  const [swot, setSwot] = useState(getSwotData());

  const handleAddItem = (category: keyof typeof swot, item: SwotItem) => {
    setSwot(prevSwot => ({
        ...prevSwot,
        [category]: [...prevSwot[category], item]
    }));
  }

  const handleUpdateItem = (category: keyof typeof swot, updatedItem: SwotItem) => {
    setSwot(prevSwot => ({
        ...prevSwot,
        [category]: prevSwot[category].map(item => item.id === updatedItem.id ? updatedItem : item)
    }));
  };

  const handleDeleteItem = (category: keyof typeof swot, itemId: string) => {
    setSwot(prevSwot => ({
        ...prevSwot,
        [category]: prevSwot[category].filter(item => item.id !== itemId)
    }));
  };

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
  const [data, setData] = useState(getOrganizationData());

  const handleAddObjective = (perspectiveName: PerspectiveName, newObjective: ObjectiveType) => {
      setData(prevData => {
          const newPerspectives = prevData.perspectives.map(p => {
              if (p.name === perspectiveName) {
                  return {
                      ...p,
                      objectives: [...p.objectives, newObjective]
                  };
              }
              return p;
          });
          return { ...prevData, perspectives: newPerspectives };
      });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Estratégia</h1>
          <p className="text-muted-foreground">Defina missão, visão, valores e objetivos estratégicos</p>
        </div>
        <AddObjectiveForm
            onAddObjective={handleAddObjective}
            teamMembers={data.teamMembers}
            trigger={
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.perspectives.map((perspective) => (
              <PerspectiveCard key={perspective.name} perspective={perspective} onAddObjective={handleAddObjective} teamMembers={data.teamMembers} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="swot" className="mt-4">
            <SwotView />
        </TabsContent>

      </Tabs>
    </div>
  );
}
