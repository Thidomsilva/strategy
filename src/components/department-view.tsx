import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getAllActionPlans } from "@/lib/data";
import type { Department, ActionPlan } from "@/lib/types";
import ActionPlanTable from "./action-plan-table";
import { Building2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


export default function DepartmentView() {
  const allActionPlans = getAllActionPlans();

  const plansByDepartment = allActionPlans.reduce((acc, plan) => {
    if (!acc[plan.department]) {
      acc[plan.department] = [];
    }
    acc[plan.department].push(plan);
    return acc;
  }, {} as Record<Department, ActionPlan[]>);

  const departments = Object.keys(plansByDepartment) as Department[];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Planos de Ação por Departamento</CardTitle>
        <CardDescription>
          Visão geral de todos os planos de ação, agrupados por seu departamento responsável.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="w-full">
          {departments.map((department) => (
            <AccordionItem key={department} value={department}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-muted-foreground" />
                  <span>{department}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <ActionPlanTable actionPlans={plansByDepartment[department]} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
