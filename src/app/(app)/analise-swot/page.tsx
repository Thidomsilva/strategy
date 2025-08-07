
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getSwotData, addSwotItem, updateSwotItem, deleteSwotItem } from "@/lib/firebase/firestore";
import type { SwotItem, SWOT } from '@/lib/types';
import { Edit, Trash2, Loader2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';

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

export default function SwotPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Análise SWOT</h1>
                    <p className="text-muted-foreground">Identifique Forças, Fraquezas, Oportunidades e Ameaças.</p>
                </div>
            </div>
            <SwotView />
        </div>
    )
}
