import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { ActionPlan, ActionPlanStatus, ActionPlanPriority } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ActionPlanTableProps {
  actionPlans: ActionPlan[];
}

export default function ActionPlanTable({ actionPlans }: ActionPlanTableProps) {
  const statusColors: Record<ActionPlanStatus, string> = {
    'Concluído': 'bg-success/20 text-success-foreground hover:bg-success/30 border-success/30',
    'Em Progresso': 'bg-primary/20 text-primary-foreground hover:bg-primary/30 border-primary/30',
    'Em Espera': 'bg-warning/20 text-warning-foreground hover:bg-warning/30 border-warning/30',
    'Não Iniciado': 'bg-muted/80 text-muted-foreground hover:bg-muted border-muted-foreground/30',
    'Planejado': 'bg-blue-500/20 text-blue-500 hover:bg-blue-500/30 border-blue-500/30',
  };

  const priorityColors: Record<ActionPlanPriority, string> = {
    'Alta': 'text-destructive',
    'Média': 'text-orange-500',
    'Baixa': 'text-muted-foreground',
  };
  
  if (actionPlans.length === 0) {
    return <div className="text-center text-muted-foreground p-8">Nenhum plano de ação para este objetivo.</div>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Plano de Ação</TableHead>
            <TableHead>Departamento</TableHead>
            <TableHead>Responsável</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Prioridade</TableHead>
            <TableHead>Início</TableHead>
            <TableHead>Prazo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {actionPlans.map((plan) => (
            <TableRow key={plan.id}>
              <TableCell className="font-medium">{plan.name}</TableCell>
              <TableCell>{plan.department}</TableCell>
              <TableCell>{plan.responsible}</TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("capitalize border", statusColors[plan.status])}>{plan.status}</Badge>
              </TableCell>
              <TableCell className={cn("font-semibold", priorityColors[plan.priority])}>
                {plan.priority}
              </TableCell>
              <TableCell>{new Date(plan.startDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</TableCell>
              <TableCell>{new Date(plan.deadline).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
