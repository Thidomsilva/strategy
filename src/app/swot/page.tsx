"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSwotData } from "@/lib/data";
import type { SwotItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

export default function SwotPage() {
  const [swot, setSwot] = useState(getSwotData());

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
                    Identifique e edite Forças, Fraquezas, Oportunidades e Ameaças da organização.
                </CardDescription>
            </CardHeader>
        </Card>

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
