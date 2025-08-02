import type { OrganizationData, SWOT, MonthlyGoal } from './types';

const organizationData: OrganizationData = {
  mission: 'Capacitar empresas com soluções tecnológicas inovadoras que impulsionam o crescimento e a eficiência.',
  vision: 'Ser o parceiro global líder em transformação digital, reconhecido por nosso compromisso com o sucesso do cliente e soluções de ponta.',
  values: ['Inovação', 'Foco no Cliente', 'Integridade', 'Colaboração'],
  perspectives: [
    {
      name: 'Financeira',
      objectives: [],
    },
    {
      name: 'Cliente',
      objectives: [],
    },
    {
      name: 'Processos Internos',
      objectives: [],
    },
    {
      name: 'Aprendizado e Crescimento',
      objectives: [],
    },
  ],
};

const swotData: SWOT = {
  strengths: [
    { id: 's1', title: 'Equipe Altamente Qualificada', description: 'Engenheiros e especialistas com vasta experiência de mercado.' },
    { id: 's2', title: 'Marca Reconhecida', description: 'Forte presença no mercado nacional e prêmios de inovação.' },
  ],
  weaknesses: [
    { id: 'w1', title: 'Processos Manuais', description: 'Algumas áreas ainda dependem de processos manuais, gerando lentidão.' },
    { id: 'w2', title: 'Alta Dependência de um Único Fornecedor', description: 'Fornecedor principal de matéria-prima detém 80% de nossas compras.' },
  ],
  opportunities: [
    { id: 'o1', title: 'Expansão para a América Latina', description: 'Mercado em crescimento com pouca concorrência qualificada.' },
    { id: 'o2', title: 'Incentivos Fiscais para Tecnologia', description: 'Novas leis de incentivo podem reduzir custos de P&D.' },
  ],
  threats: [
    { id: 't1', title: 'Novos Concorrentes Internacionais', description: 'Empresas asiáticas estão entrando no mercado com preços agressivos.' },
    { id: 't2', title: 'Variação Cambial', description: 'Aumento do dólar pode impactar o custo de componentes importados.' },
  ],
};

const monthlyGoalsData: MonthlyGoal[] = [
    { month: 'Janeiro', goal: 100000, achieved: 95000, kpiId: 'kpi-fin-1' },
    { month: 'Fevereiro', goal: 105000, achieved: 108000, kpiId: 'kpi-fin-1' },
    { month: 'Março', goal: 110000, achieved: 112000, kpiId: 'kpi-fin-1' },
    { month: 'Abril', goal: 115000, achieved: 110000, kpiId: 'kpi-fin-1' },
    { month: 'Maio', goal: 120000, achieved: 125000, kpiId: 'kpi-fin-1' },
    { month: 'Junho', goal: 125000, achieved: 130000, kpiId: 'kpi-fin-1' },
    { month: 'Julho', goal: 85, achieved: 88, kpiId: 'kpi-cust-1' },
    { month: 'Agosto', goal: 86, achieved: 87, kpiId: 'kpi-cust-1' },
    { month: 'Setembro', goal: 87, achieved: 85, kpiId: 'kpi-cust-1' },
];


export function getOrganizationData(): OrganizationData {
  const data: OrganizationData = {
    mission: 'Capacitar empresas com soluções tecnológicas inovadoras que impulsionam o crescimento e a eficiência.',
    vision: 'Ser o parceiro global líder em transformação digital, reconhecido por nosso compromisso com o sucesso do cliente e soluções de ponta.',
    values: ['Inovação', 'Foco no Cliente', 'Integridade', 'Colaboração'],
    perspectives: [
      {
        name: 'Financeira',
        objectives: [],
      },
      {
        name: 'Cliente',
        objectives: [],
      },
      {
        name: 'Processos Internos',
        objectives: [],
      },
      {
        name: 'Aprendizado e Crescimento',
        objectives: [],
      },
    ],
  };
  return data;
}

export function getAllActionPlans() {
  // This needs to be recreated since the data structure changed
  const allObjectives = organizationData.perspectives.flatMap(p => p.objectives);
  const allActionPlans = allObjectives.flatMap(o => o.actionPlans);
  return allActionPlans;
}

export function getSwotData(): SWOT {
    return swotData;
}

export function getMonthlyGoals(): MonthlyGoal[] {
    return monthlyGoalsData;
}
