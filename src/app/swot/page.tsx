"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSwotData } from "@/lib/data";
import type { SwotItem } from "@/lib/types";
import { Lightbulb, ThumbsDown, ThumbsUp, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";


const SwotCategoryCard = ({ title, items, icon, colorClass, category, onAddItem }: { title: string, items: SwotItem[], icon: React.ReactNode, colorClass: string, category: keyof typeof swotData, onAddItem: (category: keyof typeof swotData, item: SwotItem) => void }) => {
    const [open, setOpen] = useState(false);
    const [newItemTitle, setNewItemTitle] = useState("");
    const [newItemDescription, setNewItemDescription] = useState("");

    const handleSubmit = () => {
        if (newItemTitle && newItemDescription) {
            onAddItem(category, {
                id: `${category}-${Date.now()}`,
                title: newItemTitle,
                description: newItemDescription,
            });
            setNewItemTitle("");
            setNewItemDescription("");
            setOpen(false);
        }
    }


    return (
        <Card className="shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <span className={colorClass}>{icon}</span>
                        {title}
                    </div>
                     <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                           <Button variant="ghost" size="icon">
                                <PlusCircle className="h-5 w-5" />
                           </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Adicionar a {title}</DialogTitle>
                            </DialogHeader>
                             <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Título</Label>
                                    <Input id="title" value={newItemTitle} onChange={(e) => setNewItemTitle(e.target.value)} placeholder="Ex: Equipe qualificada" />
                                </div>
                                <div className="space-y-2">
                                     <Label htmlFor="description">Descrição</Label>
                                    <Textarea id="description" value={newItemDescription} onChange={(e) => setNewItemDescription(e.target.value)} placeholder="Ex: Engenheiros com vasta experiência..." />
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
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <ul className="space-y-3">
                    {items.map(item => (
                        <li key={item.id}>
                            <h4 className="font-semibold">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

const swotData = getSwotData();

export default function SwotPage() {
  const [swot, setSwot] = useState(swotData);

  const handleAddItem = (category: keyof typeof swot, item: SwotItem) => {
    setSwot(prevSwot => ({
        ...prevSwot,
        [category]: [...prevSwot[category], item]
    }));
  }

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Análise SWOT</CardTitle>
                <CardDescription>
                    Identifique as Forças, Fraquezas, Oportunidades e Ameaças para fundamentar seu planejamento estratégico.
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SwotCategoryCard 
                title="Forças" 
                items={swot.strengths} 
                icon={<ThumbsUp />} 
                colorClass="text-success"
                category="strengths"
                onAddItem={handleAddItem}
            />
            <SwotCategoryCard 
                title="Fraquezas" 
                items={swot.weaknesses}
                icon={<ThumbsDown />}
                colorClass="text-destructive"
                category="weaknesses"
                onAddItem={handleAddItem}
            />
            <SwotCategoryCard 
                title="Oportunidades" 
                items={swot.opportunities}
                icon={<Lightbulb />}
                colorClass="text-warning"
                category="opportunities"
                onAddItem={handleAddItem}
            />
            <SwotCategoryCard 
                title="Ameaças" 
                items={swot.threats}
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>}
                colorClass="text-orange-600"
                category="threats"
                onAddItem={handleAddItem}
            />
        </div>
    </div>
  );
}
