
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getOrganizationData, getSwotData } from "@/lib/data";
import type { Perspective, PerspectiveName, Objective as ObjectiveType, SwotItem } from '@/lib/types';
import { DollarSign, Users, Workflow, BrainCircuit, Plus } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
  Financeira: <DollarSign className="h-6 w-6 text-primary" />,
  Cliente: <Users className="h-6 w-6 text-primary" />,
  'Processos Internos': <Workflow className="h-6 w-6 text-primary" />,
  'Aprendizado e Crescimento': <BrainCircuit className="h-6 w-6 text-primary" />,
};

function AddObjectiveForm({ onAddObjective, perspectiveName, trigger }: { onAddObjective: (perspectiveName: PerspectiveName, objective: ObjectiveType) => void, perspectiveName?: PerspectiveName, trigger: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [perspective, setPerspective] = useState<PerspectiveName>(perspectiveName || 'Financeira');

    const handleSubmit = () => {
        if (name) {
            const newObjective: ObjectiveType = {
                id: `obj-${Date.now()}`,
                name,
                kpis: [],
                actionPlans: [],
            };
            onAddObjective(perspective, newObjective);
            setName('');
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Adicionar Novo Objetivo Estratégico</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome do Objetivo</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Aumentar a Receita" />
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
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit}>Salvar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

const PerspectiveCard = ({ perspective, onAddObjective }: { perspective: Perspective; onAddObjective: (perspectiveName: PerspectiveName, objective: ObjectiveType) => void }) => {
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

const SwotCategoryCard = ({ title, items, colorClass, category, onAddItem, placeholder }: { title: string, items: SwotItem[], colorClass: string, category: keyof ReturnType<typeof getSwotData>, onAddItem: (category: keyof ReturnType<typeof getSwotData>, item: SwotItem) => void, placeholder: string }) => {
    const [newItemTitle, setNewItemTitle] = useState("");

    const handleSubmit = () => {
        if (newItemTitle.trim()) {
            onAddItem(category, {
                id: `${category}-${Date.now()}`,
                title: newItemTitle,
                description: "", // Description is not part of the new design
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
                            <li key={item.id} className="text-sm p-2 border rounded-md bg-muted/40">
                                {item.title}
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

  return (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SwotCategoryCard 
                title="Forças" 
                items={swot.strengths} 
                colorClass="text-success"
                category="strengths"
                onAddItem={handleAddItem}
                placeholder="Adicione uma força..."
            />
            <SwotCategoryCard 
                title="Fraquezas" 
                items={swot.weaknesses}
                colorClass="text-destructive"
                category="weaknesses"
                onAddItem={handleAddItem}
                placeholder="Adicione uma fraqueza..."
            />
            <SwotCategoryCard 
                title="Oportunidades" 
                items={swot.opportunities}
                colorClass="text-blue-600"
                category="opportunities"
                onAddItem={handleAddItem}
                placeholder="Adicione uma oportunidade..."
            />
            <SwotCategoryCard 
                title="Ameaças" 
                items={swot.threats}
                colorClass="text-warning"
                category="threats"
                onAddItem={handleAddItem}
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
              <PerspectiveCard key={perspective.name} perspective={perspective} onAddObjective={handleAddObjective} />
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
