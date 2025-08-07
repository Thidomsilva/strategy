
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Upload, List, Loader, CheckCircle, AlertCircle, CalendarIcon } from 'lucide-react';
import type { ActionPlan } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';


export default function AddActionPlanForm({ onAddPlan }: { onAddPlan: (plan: ActionPlan) => void }) {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [responsible, setResponsible] = useState("");
    const [status, setStatus] = useState<ActionPlan['status']>('Planejado');
    const [priority, setPriority] = useState<ActionPlan['priority']>('Média');
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [deadline, setDeadline] = useState<Date | undefined>();
    const [department, setDepartment] = useState<ActionPlan['department']>('Geral');

    const handleSubmit = () => {
        if (name && responsible && deadline && startDate) {
            const newPlan: ActionPlan = {
                id: `ap-${Date.now()}`,
                name,
                responsible,
                status,
                priority,
                startDate: startDate.toISOString(),
                deadline: deadline.toISOString(),
                department,
            };
            // onAddPlan(newPlan); // Firestore logic to be added
            // Reset form
            setName('');
            setResponsible('');
            setStatus('Planejado');
            setPriority('Média');
            setStartDate(undefined);
            setDeadline(undefined);
            setDepartment('Geral');
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Plano de Ação
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>Novo Plano de Ação (Em Breve)</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Título *</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Digite o título do plano de ação" disabled/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="responsible">Responsável *</Label>
                        <Input id="responsible" value={responsible} onChange={(e) => setResponsible(e.target.value)} placeholder="Nome do responsável" disabled/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="department">Setor *</Label>
                         <Select value={department} onValueChange={(value: ActionPlan['department']) => setDepartment(value)} disabled>
                            <SelectTrigger id="department">
                                <SelectValue placeholder="Selecione o setor" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Geral">Geral</SelectItem>
                                <SelectItem value="RH">RH</SelectItem>
                                <SelectItem value="Financeiro">Financeiro</SelectItem>
                                <SelectItem value="Marketing">Marketing</SelectItem>
                                <SelectItem value="Operações">Operações</SelectItem>
                                <SelectItem value="TI">TI</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="priority">Prioridade</Label>
                            <Select value={priority} onValueChange={(value: ActionPlan['priority']) => setPriority(value)} disabled>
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
                         <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <Select value={status} onValueChange={(value: ActionPlan['status']) => setStatus(value)} disabled>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione o status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Planejado">Planejado</SelectItem>
                                    <SelectItem value="Não Iniciado">Não Iniciado</SelectItem>
                                    <SelectItem value="Em Progresso">Em Progresso</SelectItem>
                                    <SelectItem value="Concluído">Concluído</SelectItem>
                                    <SelectItem value="Em Espera">Em Espera</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="start-date">Data de Início</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        disabled
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !startDate && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {startDate ? format(startDate, "dd/MM/yyyy") : <span>dd/mm/aaaa</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={startDate}
                                        onSelect={setStartDate}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="deadline">Data de Fim</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        disabled
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !deadline && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {deadline ? format(deadline, "dd/MM/yyyy") : <span>dd/mm/aaaa</span>}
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
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit} disabled>Criar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

