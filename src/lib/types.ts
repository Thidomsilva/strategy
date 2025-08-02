export type ActionPlanStatus = 'Not Started' | 'In Progress' | 'Completed' | 'On Hold';
export type ActionPlanPriority = 'High' | 'Medium' | 'Low';
export type Department = 'HR' | 'Finance' | 'Marketing' | 'Operations' | 'IT';

export interface ActionPlan {
  id: string;
  name: string;
  responsible: string;
  status: ActionPlanStatus;
  priority: ActionPlanPriority;
  deadline: string;
  department: Department;
}

export interface KPI {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: 'percentage' | 'currency' | 'number' | 'days';
}

export interface Objective {
  id: string;
  name: string;
  kpis: KPI[];
  actionPlans: ActionPlan[];
}

export type PerspectiveName = 'Financial' | 'Customer' | 'Internal Processes' | 'Learning & Growth';

export interface Perspective {
  name: PerspectiveName;
  objectives: Objective[];
}

export interface OrganizationData {
  mission: string;
  vision: string;
  values: string[];
  perspectives: Perspective[];
}
