
"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { getOrganizationData } from '@/lib/data';
import StrategyDashboard from '@/components/strategy-dashboard';
import { Icons } from '@/components/icons';
import { Target, Users, Workflow, BrainCircuit, Pencil, Plus, Trash2 } from 'lucide-react';
import type { PerspectiveName } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const EditValueDialog = ({
  trigger,
  title,
  initialValue,
  onSave
}: {
  trigger: React.ReactNode,
  title: string,
  initialValue: string,
  onSave: (newValue: string) => void
}) => {
  const [value, setValue] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);

  const handleSave = () => {
    onSave(value);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <Textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={5}
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};


const EditValuesListDialog = ({
  trigger,
  title,
  initialValues,
  onSave
}: {
  trigger: React.ReactNode,
  title: string,
  initialValues: string[],
  onSave: (newValues: string[]) => void
}) => {
    const [values, setValues] = useState(initialValues);
    const [isOpen, setIsOpen] = useState(false);

    const handleValueChange = (index: number, newValue: string) => {
        const newValues = [...values];
        newValues[index] = newValue;
        setValues(newValues);
    };

    const handleAddValue = () => {
        setValues([...values, '']);
    };

    const handleRemoveValue = (index: number) => {
        setValues(values.filter((_, i) => i !== index));
    };

    const handleSave = () => {
        onSave(values.filter(v => v.trim() !== '')); // Salva apenas valores não vazios
        setIsOpen(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                <div className="py-4 space-y-3 max-h-80 overflow-y-auto">
                    {values.map((value, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <Input
                                value={value}
                                onChange={(e) => handleValueChange(index, e.target.value)}
                                placeholder={`Valor ${index + 1}`}
                            />
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveValue(index)}>
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                        </div>
                    ))}
                     <Button variant="outline" size="sm" onClick={handleAddValue} className="mt-2">
                        <Plus className="mr-2 h-4 w-4" />
                        Adicionar Valor
                    </Button>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave}>Salvar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};


export default function DashboardPage() {
  const [data, setData] = useState(getOrganizationData());

  const perspectiveIcons: Record<PerspectiveName, React.ReactNode> = {
    Financeira: <Target className="h-5 w-5 text-muted-foreground" />,
    Cliente: <Users className="h-5 w-5 text-muted-foreground" />,
    'Processos Internos': <Workflow className="h-5 w-5 text-muted-foreground" />,
    'Aprendizado e Crescimento': <BrainCircuit className="h-5 w-5 text-muted-foreground" />,
  };

  const handleSaveMission = (newMission: string) => {
    setData({ ...data, mission: newMission });
  };

  const handleSaveVision = (newVision: string) => {
    setData({ ...data, vision: newVision });
  };
  
  const handleSaveValues = (newValues: string[]) => {
      setData({ ...data, values: newValues });
  };


  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Missão</CardTitle>
             <EditValueDialog
                trigger={
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                }
                title="Editar Missão"
                initialValue={data.mission}
                onSave={handleSaveMission}
            />
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{data.mission}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Visão</CardTitle>
            <EditValueDialog
                trigger={
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                }
                title="Editar Visão"
                initialValue={data.vision}
                onSave={handleSaveVision}
            />
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{data.vision}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Valores Fundamentais</CardTitle>
            <EditValuesListDialog 
               trigger={
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                }
                title="Editar Valores Fundamentais"
                initialValues={data.values}
                onSave={handleSaveValues}
            />
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {data.values.map((value) => (
                <li key={value} className="text-muted-foreground flex items-center gap-2">
                  <Icons.value className="h-4 w-4 text-accent" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Balanced Scorecard</CardTitle>
            <CardDescription>Acompanhe os objetivos e KPIs da sua organização.</CardDescription>
        </CardHeader>
        <CardContent>
            <StrategyDashboard data={data} perspectiveIcons={perspectiveIcons} />
        </CardContent>
      </Card>
    </>
  );
}
