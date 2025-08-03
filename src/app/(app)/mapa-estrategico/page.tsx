

'use client';

import { useState, useEffect } from 'react';
import { getPerspectives } from "@/lib/firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StrategicMap from "@/components/strategic-map";
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Objective, Perspective } from '@/lib/types';


function AddRelationForm({ objectives }: { objectives: Objective[] }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Relação
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Nova Relação de Objetivos</DialogTitle>
                    <DialogDescription>
                        Crie uma relação de causa e efeito entre dois objetivos estratégicos.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="source-objective">Objetivo de Origem</Label>
                        <Select>
                            <SelectTrigger id="source-objective">
                                <SelectValue placeholder="Selecione o objetivo de origem" />
                            </SelectTrigger>
                            <SelectContent>
                                {objectives.map(obj => (
                                    <SelectItem key={obj.id} value={obj.id}>{obj.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="destination-objective">Objetivo de Destino</Label>
                        <Select>
                            <SelectTrigger id="destination-objective">
                                <SelectValue placeholder="Selecione o objetivo de destino" />
                            </SelectTrigger>
                            <SelectContent>
                                {objectives.map(obj => (
                                    <SelectItem key={obj.id} value={obj.id}>{obj.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="description">Descrição (opcional)</Label>
                        <Textarea id="description" placeholder="Ex: Como o objetivo de origem impacta o destino?" />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                         <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button disabled>Salvar (em breve)</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


export default function StrategicMapPage() {
  const [perspectives, setPerspectives] = useState<Perspective[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPerspectives().then(data => {
      setPerspectives(data);
      setLoading(false);
    });
  }, []);

  const allObjectives = perspectives.flatMap(p => p.objectives);

  return (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Mapa Estratégico</CardTitle>
                <CardDescription>
                    Visualize a relação de causa e efeito entre os objetivos estratégicos.
                </CardDescription>
            </div>
            <AddRelationForm objectives={allObjectives} />
        </CardHeader>
        <CardContent>
            {loading ? (
                 <div className="flex justify-center items-center h-96"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : (
                 <StrategicMap perspectives={perspectives} />
            )}
        </CardContent>
    </Card>
  );
}
