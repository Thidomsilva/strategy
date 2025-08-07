
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { KPI, Objective, PerspectiveName } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AddKpiForm({ objectives, onAddKpi }: { objectives: (Objective & { perspectiveName: PerspectiveName })[], onAddKpi: (objectiveId: string, kpi: KPI) => void }) {
    const [open, setOpen] = useState(false);
    const [objectiveId, setObjectiveId] = useState<string | undefined>();
    const [name, setName] = useState("");
    const [unit, setUnit] = useState<KPI['unit']>('number');
    const [frequency, setFrequency] = useState("Mensal");
    const [target, setTarget] = useState(0);
    const [current, setCurrent] = useState(0);

    const handleSubmit = () => {
        if (name && objectiveId && target > 0) {
            const newKpi: KPI = {
                id: `kpi-${Date.now()}`,
                name,
                target,
                current,
                unit,
                // frequency is not part of the KPI type, so we won't add it for now
            };
            // onAddKpi(objectiveId, newKpi); // Firestore logic to be added
            // Reset form
            setObjectiveId(undefined);
            setName('');
            setUnit('number');
            setFrequency('Mensal');
            setTarget(0);
            setCurrent(0);
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Indicador
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Novo Indicador</DialogTitle>
                    <DialogDescription>
                        Crie um novo Key Performance Indicator (KPI) para monitorar um objetivo.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                     <div className="space-y-2">
                        <Label htmlFor="objective">Objetivo Estratégico *</Label>
                        <Select value={objectiveId} onValueChange={setObjectiveId}>
                            <SelectTrigger id="objective">
                                <SelectValue placeholder="Selecione um objetivo" />
                            </SelectTrigger>
                            <SelectContent>
                                {objectives.map(obj => (
                                    <SelectItem key={obj.id} value={obj.id}>
                                        <div className="flex flex-col">
                                            <span>{obj.name}</span>
                                            <span className="text-xs text-muted-foreground">{obj.perspectiveName}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="name">Nome do Indicador *</Label>
                        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Receita Mensal Recorrente" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                             <Label htmlFor="unit">Unidade *</Label>
                             <Select value={unit} onValueChange={(value: KPI['unit']) => setUnit(value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione a unidade" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="number">Número</SelectItem>
                                    <SelectItem value="currency">Moeda (R$)</SelectItem>
                                    <SelectItem value="percentage">Porcentagem (%)</SelectItem>
                                    <SelectItem value="days">Dias</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="frequency">Frequência</Label>
                             <Select value={frequency} onValueChange={setFrequency}>
                                <SelectTrigger id="frequency">
                                    <SelectValue placeholder="Selecione a frequência" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Diária">Diária</SelectItem>
                                    <SelectItem value="Semanal">Semanal</SelectItem>
                                    <SelectItem value="Mensal">Mensal</SelectItem>
                                    <SelectItem value="Trimestral">Trimestral</SelectItem>
                                    <SelectItem value="Anual">Anual</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="target">Meta *</Label>
                            <Input id="target" type="number" placeholder="Valor da meta" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="current">Valor Atual</Label>
                            <Input id="current" type="number" placeholder="Valor atual (opcional)" value={current} onChange={(e) => setCurrent(Number(e.target.value))} />
                        </div>
                    </div>
                     <p className="text-sm text-muted-foreground pt-2">
                        * A funcionalidade de salvar ainda não está implementada.
                     </p>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit} disabled>Criar Indicador (Em Breve)</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
