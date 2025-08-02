
'use client';

import { useState } from 'react';
import type { OrganizationData, Perspective, PerspectiveName, ActionPlan } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import KpiCard from './kpi-card';
import ActionPlanTable from './action-plan-table';
import DepartmentView from './department-view';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { PlusCircle } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from './ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';


interface AddActionPlanProps {
  objectiveId: string;
  onAddPlan: (objectiveId: string, plan: ActionPlan) => void;
}

function AddActionPlanForm({ objectiveId, onAddPlan }: AddActionPlanProps) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [responsible, setResponsible] = useState("");
    const [status, setStatus] = useState<ActionPlan['status']>('Não Iniciado');
    const [priority, setPriority] = useState<ActionPlan['priority']>('Média');
    const [deadline, setDeadline] = useState<Date | undefined>();
    const [department, setDepartment] = useState<ActionPlan['department']>('TI');

    const handleSubmit = () => {
        if (name && responsible && deadline) {
            const newPlan: ActionPlan = {
                id: `ap-${Date.now()}`,
                name,
                responsible,
                status,
                priority,
                deadline: deadline.toISOString(),
                department,
            };
            onAddPlan(objectiveId, newPlan);
            // Reset form
            setName('');
            setResponsible('');
            setStatus('Não Iniciado');
            setPriority('Média');
            setDeadline(undefined);
            setDepartment('TI');
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Adicionar Plano
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Adicionar Novo Plano de Ação</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome do Plano</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Otimizar processo de vendas" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="responsible">Responsável</Label>
                        <Input id="responsible" value={responsible} onChange={(e) => setResponsible(e.target.value)} placeholder="Ex: João da Silva" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={status} onValueChange={(value: ActionPlan['status']) => setStatus(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione o status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Não Iniciado">Não Iniciado</SelectItem>
                                    <SelectItem value="Em Progresso">Em Progresso</SelectItem>
                                    <SelectItem value="Concluído">Concluído</SelectItem>
                                    <SelectItem value="Em Espera">Em Espera</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="priority">Prioridade</Label>
                            <Select value={priority} onValueChange={(value: ActionPlan['priority']) => setPriority(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione a prioridade" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Alta">Alta</SelectItem>
                                    <SelectItem value="Média">Média</SelectItem>
                                    <SelectItem value="Baixa">Baixa</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="deadline">Prazo</Label>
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
                                        {deadline ? format(deadline, "PPP") : <span>Escolha uma data</span>}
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
                        <div className="space-y-2">
                            <Label htmlFor="department">Departamento</Label>
                             <Select value={department} onValueChange={(value: ActionPlan['department']) => setDepartment(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione o departamento" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="RH">RH</SelectItem>
                                    <SelectItem value="Financeiro">Financeiro</SelectItem>
                                    <SelectItem value="Marketing">Marketing</SelectItem>
                                    <SelectItem value="Operações">Operações</SelectItem>
                                    <SelectItem value="TI">TI</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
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

interface StrategyDashboardProps {
  data: OrganizationData;
  perspectiveIcons: Record<PerspectiveName, React.ReactNode>;
  showTabs?: boolean;
}

export default function StrategyDashboard({ data: initialData, perspectiveIcons, showTabs = true }: StrategyDashboardProps) {
  const [mainView, setMainView] = useState('bsc');
  const [organizationData, setOrganizationData] = useState(initialData);

  const showDepartmentView = organizationData.perspectives.some(p => p.objectives.some(o => o.actionPlans.length > 0));
  
  const handleAddPlan = (objectiveId: string, newPlan: ActionPlan) => {
    setOrganizationData(prevData => {
        const newData = { ...prevData };
        const perspectives = newData.perspectives.map(p => ({
            ...p,
            objectives: p.objectives.map(o => {
                if (o.id === objectiveId) {
                    return {
                        ...o,
                        actionPlans: [...o.actionPlans, newPlan]
                    };
                }
                return o;
            })
        }));
        return { ...newData, perspectives };
    });
  };


  if (!showTabs) {
    return <BscView perspectives={organizationData.perspectives} perspectiveIcons={perspectiveIcons} onAddPlan={handleAddPlan} />;
  }

  return (
    <Tabs value={mainView} onValueChange={setMainView} className="w-full">
        {showDepartmentView && (
            <TabsList className="grid w-full grid-cols-2 md:w-96 mb-4">
                <TabsTrigger value="bsc">Visão BSC</TabsTrigger>
                <TabsTrigger value="departments">Visão por Departamento</TabsTrigger>
            </TabsList>
        )}
      <TabsContent value="bsc" className="mt-0">
        <BscView perspectives={organizationData.perspectives} perspectiveIcons={perspectiveIcons} onAddPlan={handleAddPlan} />
      </TabsContent>
       {showDepartmentView && (
        <TabsContent value="departments" className="mt-0">
            <DepartmentView />
        </TabsContent>
       )}
    </Tabs>
  );
}

interface BscViewProps {
  perspectives: Perspective[];
  perspectiveIcons: Record<PerspectiveName, React.ReactNode>;
  onAddPlan: (objectiveId: string, plan: ActionPlan) => void;
}

function BscView({ perspectives, perspectiveIcons, onAddPlan }: BscViewProps) {
  return (
    <Tabs defaultValue={perspectives[0]?.name || 'Financeira'} className="w-full lg:grid lg:grid-cols-[200px_1fr] lg:gap-6" orientation="vertical">
      <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-col lg:h-auto mb-4 lg:mb-0">
        {perspectives.map((p) => (
          <TabsTrigger key={p.name} value={p.name} className="flex gap-2 items-center justify-start lg:justify-start">
            {perspectiveIcons[p.name]}
            <span>{p.name}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="lg:col-span-1">
        {perspectives.map((p) => (
            <TabsContent key={p.name} value={p.name} className="mt-0">
            <Accordion type="single" collapsible className="w-full" defaultValue={p.objectives[0]?.id}>
                {p.objectives.map((objective) => (
                <AccordionItem key={objective.id} value={objective.id}>
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    {objective.name}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-6 pt-2">
                    {objective.kpis.length > 0 && (
                        <div>
                            <h3 className="text-md font-medium mb-2 text-muted-foreground">Indicadores Chave de Desempenho</h3>
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {objective.kpis.map((kpi) => (
                                <KpiCard key={kpi.id} kpi={kpi} />
                            ))}
                            </div>
                        </div>
                    )}
                    
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-md font-medium text-muted-foreground">Planos de Ação</h3>
                            <AddActionPlanForm objectiveId={objective.id} onAddPlan={onAddPlan} />
                        </div>
                        <ActionPlanTable actionPlans={objective.actionPlans} />
                    </div>

                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
            </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}

