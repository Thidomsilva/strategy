
"use client";

import { useState } from 'react';
import { getOrganizationData } from '@/lib/data';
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
import { Textarea } from '@/components/ui/textarea';
import { Pencil, Plus, Trash2, CheckCircle, Target, Gem } from 'lucide-react';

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
        onSave(values.filter(v => v.trim() !== ''));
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
    <div className="space-y-8">
      <div className="bg-card border rounded-lg p-6 md:p-8 shadow-sm">
        <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                <Target className="h-7 w-7 text-primary" />
                Nossa Missão
            </h2>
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
        </div>
        <p className="mt-4 text-muted-foreground text-lg">{data.mission}</p>
      </div>

      <div className="bg-card border rounded-lg p-6 md:p-8 shadow-sm">
        <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                <Gem className="h-7 w-7 text-primary" />
                Nossa Visão
            </h2>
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
        </div>
        <p className="mt-4 text-muted-foreground text-lg">{data.vision}</p>
      </div>
      
      <div className="bg-card border rounded-lg p-6 md:p-8 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
                <CheckCircle className="h-7 w-7 text-primary" />
                Nossos Valores
            </h2>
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
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.values.map((value) => (
            <div key={value} className="bg-background/50 p-4 rounded-lg text-center">
                <p className="font-semibold text-lg text-foreground">{value}</p>
            </div>
            ))}
        </div>
      </div>
    </div>
  );
}
