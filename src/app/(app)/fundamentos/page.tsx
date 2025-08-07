
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrganizationData } from "@/lib/firebase/firestore";
import { Loader2, Pen, Trash2, Eye, Shield, Target } from "lucide-react";
import type { SVGProps } from 'react';

// Icons for different sections
const sectionIcons: Record<string, React.ReactNode> = {
  mission: <Target className="h-6 w-6 text-primary" />,
  vision: <Eye className="h-6 w-6 text-primary" />,
  values: <Shield className="h-6 w-6 text-primary" />,
};

interface FundamentoCardProps {
  title: string;
  content: string | string[];
  icon: React.ReactNode;
}

const FundamentoCard = ({ title, content, icon }: FundamentoCardProps) => {
  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          {icon}
          <CardTitle className="text-xl">{title}</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Pen className="h-4 w-4" />
            <span className="sr-only">Editar</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" disabled>
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Excluir</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {Array.isArray(content) ? (
          <ul className="space-y-2 list-inside list-disc">
            {content.map((item, index) => (
              <li key={index} className="text-muted-foreground">{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">{content}</p>
        )}
      </CardContent>
    </Card>
  );
};


const FundamentosView = () => {
    const [data, setData] = useState<{mission: string; vision: string; values: string[]} | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getOrganizationData()
            .then(fetchedData => {
                setData({
                    mission: fetchedData.mission,
                    vision: fetchedData.vision,
                    values: fetchedData.values,
                });
            })
            .catch(err => {
                console.error("Failed to load organization data:", err);
                // Handle error state if necessary
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }
    
    if (!data) {
        return <div className="text-center text-muted-foreground">Não foi possível carregar os dados.</div>;
    }
    
    return (
        <div className="space-y-6">
            <FundamentoCard title="Missão" content={data.mission} icon={sectionIcons.mission} />
            <FundamentoCard title="Visão" content={data.vision} icon={sectionIcons.vision} />
            <FundamentoCard title="Valores" content={data.values} icon={sectionIcons.values} />
        </div>
    )
}

export default function FundamentosPage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Fundamentos</h1>
          <p className="text-muted-foreground">Defina a Missão, Visão e Valores da sua organização.</p>
        </div>
      </div>
      <FundamentosView />
    </div>
  );
}
