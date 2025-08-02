'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { KPI } from '@/lib/types';

interface KpiCardProps {
  kpi: KPI;
}

export default function KpiCard({ kpi }: KpiCardProps) {
  const performance = kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
  
  const getPerformanceColor = () => {
    if (performance >= 90) return 'bg-success';
    if (performance >= 70) return 'bg-warning';
    return 'bg-destructive';
  };
  
  const formattedValue = (value: number, unit: KPI['unit']) => {
    switch(unit) {
      case 'percentage': return `${value}%`;
      case 'currency': return `R$${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
      case 'days': return `${value} dias`;
      default: return value.toLocaleString('pt-BR');
    }
  }

  return (
    <Card className="flex flex-col shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <CardDescription>{kpi.name}</CardDescription>
        <CardTitle className="text-3xl">{formattedValue(kpi.current, kpi.unit)}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-xs text-muted-foreground">
          Meta: {formattedValue(kpi.target, kpi.unit)}
        </div>
        <Progress value={performance} className="mt-2 h-3" indicatorClassName={getPerformanceColor()} />
      </CardContent>
      <CardFooter>
        <div className={cn("font-bold text-lg", getPerformanceColor().replace('bg-','text-'))}>
          {performance.toFixed(0)}%
        </div>
      </CardFooter>
    </Card>
  );
}
