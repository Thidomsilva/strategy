'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { KPI, Objective, OrganizationData, Perspective } from '@/lib/types';
import SuggestionsModal from './suggestions-modal';

interface KpiCardProps {
  kpi: KPI;
  objective: Objective;
  perspective: Perspective;
  organizationData: OrganizationData;
}

export default function KpiCard({ kpi, objective, perspective, organizationData }: KpiCardProps) {
  const performance = kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
  const isLagging = performance < 90;

  const getPerformanceColor = () => {
    if (performance >= 90) return 'bg-success';
    if (performance >= 70) return 'bg-warning';
    return 'bg-destructive';
  };
  
  const formattedValue = (value: number, unit: KPI['unit']) => {
    switch(unit) {
      case 'percentage': return `${value}%`;
      case 'currency': return `$${value.toLocaleString()}`;
      default: return value.toLocaleString();
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <CardDescription>{kpi.name}</CardDescription>
        <CardTitle className="text-3xl">{formattedValue(kpi.current, kpi.unit)}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-xs text-muted-foreground">
          Target: {formattedValue(kpi.target, kpi.unit)}
        </div>
        <Progress value={performance} className="mt-2 h-3" indicatorClassName={getPerformanceColor()} />
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className={cn("font-bold text-lg", getPerformanceColor().replace('bg-','text-'))}>
          {performance.toFixed(0)}%
        </div>
        {isLagging && (
          <SuggestionsModal 
            kpi={kpi}
            objective={objective}
            perspective={perspective}
            organizationData={organizationData}
          />
        )}
      </CardFooter>
    </Card>
  );
}
