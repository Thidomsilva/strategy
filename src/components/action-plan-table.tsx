import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { ActionPlan, ActionPlanStatus, ActionPlanPriority } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ActionPlanTableProps {
  actionPlans: ActionPlan[];
}

export default function ActionPlanTable({ actionPlans }: ActionPlanTableProps) {
  const statusColors: Record<ActionPlanStatus, string> = {
    'Completed': 'bg-success/20 text-success-foreground hover:bg-success/30 border-success/30',
    'In Progress': 'bg-primary/20 text-primary-foreground hover:bg-primary/30 border-primary/30',
    'On Hold': 'bg-warning/20 text-warning-foreground hover:bg-warning/30 border-warning/30',
    'Not Started': 'bg-muted/80 text-muted-foreground hover:bg-muted border-muted-foreground/30',
  };

  const priorityColors: Record<ActionPlanPriority, string> = {
    'High': 'text-destructive',
    'Medium': 'text-orange-500',
    'Low': 'text-muted-foreground',
  };
  
  if (actionPlans.length === 0) {
    return <div className="text-center text-muted-foreground p-4">No action plans for this objective.</div>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Action Plan</TableHead>
            <TableHead>Responsible</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Deadline</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {actionPlans.map((plan) => (
            <TableRow key={plan.id}>
              <TableCell className="font-medium">{plan.name}</TableCell>
              <TableCell>{plan.responsible}</TableCell>
              <TableCell>
                <Badge variant="outline" className={cn("capitalize", statusColors[plan.status])}>{plan.status}</Badge>
              </TableCell>
              <TableCell className={cn("font-semibold", priorityColors[plan.priority])}>
                {plan.priority}
              </TableCell>
              <TableCell>{new Date(plan.deadline).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
