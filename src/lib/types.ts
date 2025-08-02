
export type ActionPlanStatus = 'Planejado' | 'Não Iniciado' | 'Em Progresso' | 'Concluído' | 'Em Espera';
export type ActionPlanPriority = 'Alta' | 'Média' | 'Baixa';
export type Department = 'Geral' | 'RH' | 'Financeiro' | 'Marketing' | 'Operações' | 'TI';

export interface ActionPlan {
  id: string;
  name: string;
  responsible: string;
  status: ActionPlanStatus;
  priority: ActionPlanPriority;
  startDate: string; // Should be ISO string
  deadline: string; // Should be ISO string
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
  description: string;
  responsible: string;
  priority: 'Alta' | 'Média' | 'Baixa';
  deadline: string; // Should be ISO string
  kpis: KPI[];
  actionPlans: ActionPlan[];
}

export type PerspectiveName = 'Financeira' | 'Cliente' | 'Processos Internos' | 'Aprendizado e Crescimento';

export interface Perspective {
  id: string; // Firestore document ID
  name: PerspectiveName;
  objectives: Objective[];
}

export interface TeamMember {
  id: string; // Firestore document ID
  name: string;
  role: string;
  avatar: string;
  initial: string;
}

export interface OrganizationData {
  mission: string;
  vision: string;
  values: string[];
  perspectives: Perspective[];
  teamMembers: TeamMember[];
}

export interface SwotItem {
  id: string;
  title: string;
  description: string;
}

export interface SWOT {
  strengths: SwotItem[];
  weaknesses: SwotItem[];
  opportunities: SwotItem[];
  threats: SwotItem[];
}

export interface MonthlyGoalData {
    month: string;
    planned: number | null;
    achieved: number | null;
}
