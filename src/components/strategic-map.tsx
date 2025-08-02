"use client";

import type { Perspective } from '@/lib/types';
import { ArrowDown } from 'lucide-react';

interface StrategicMapProps {
    perspectives: Perspective[];
}

const perspectiveColors: { [key: string]: string } = {
    'Financeira': 'border-t-blue-500',
    'Cliente': 'border-t-green-500',
    'Processos Internos': 'border-t-yellow-500',
    'Aprendizado e Crescimento': 'border-t-purple-500',
}

const perspectiveNamesInOrder = ['Financeira', 'Cliente', 'Processos Internos', 'Aprendizado e Crescimento'];

export default function StrategicMap({ perspectives }: StrategicMapProps) {
    const sortedPerspectives = [...perspectives].sort((a, b) => {
        return perspectiveNamesInOrder.indexOf(a.name) - perspectiveNamesInOrder.indexOf(b.name);
    });

    return (
        <div className="flex flex-col items-center gap-4 p-4 overflow-x-auto">
            {sortedPerspectives.map((perspective, pIndex) => (
                <div key={perspective.name} className="flex flex-col items-center w-full">
                    <div className="w-full">
                        <h3 className={`text-xl font-bold text-center p-2 rounded-t-lg bg-card ${perspectiveColors[perspective.name]} border-t-4`}>
                            {perspective.name}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-muted/40 rounded-b-lg">
                            {perspective.objectives.map(objective => (
                                <div key={objective.id} className="bg-card p-4 rounded-lg shadow text-center">
                                    {objective.name}
                                </div>
                            ))}
                        </div>
                    </div>

                    {pIndex < sortedPerspectives.length - 1 && (
                         <div className="my-4 text-primary">
                            <ArrowDown className="h-8 w-8 animate-bounce" />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
