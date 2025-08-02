

import type { OrganizationData, SWOT, MonthlyGoalData } from './types';

const kpisData = {
  finance: [
    { id: 'kpi-fin-1', name: 'Receita Mensal Recorrente', target: 1770000, current: 958000, unit: 'currency' as const },
  ],
  customer: [
     { id: 'kpi-cust-1', name: 'Novos Clientes Mensais', target: 270, current: 150, unit: 'number' as const },
  ],
  processes: [
    { id: 'kpi-proc-1', name: 'Tempo Médio de Resolução de Chamados', target: 24, current: 30, unit: 'days' as const },
  ],
  learning: [
     { id: 'kpi-learn-1', name: '% de Colaboradores com Certificação', target: 80, current: 65, unit: 'percentage' as const },
  ]
};

const actionPlansData = {
  'obj-fin-1': [
    { id: 'ap-1', name: 'Expandir para novos mercados', responsible: 'Equipe de Vendas', status: 'Em Progresso' as const, priority: 'Alta' as const, startDate: '2024-01-01', deadline: '2024-12-31', department: 'Marketing' as const },
  ],
  'obj-cust-1': [
      { id: 'ap-2', name: 'Implementação de CRM completo', responsible: 'Equipe de TI', status: 'Concluído' as const, priority: 'Alta' as const, startDate: '2024-01-01', deadline: '2024-06-30', department: 'TI' as const },
      { id: 'ap-3', name: 'Campanha de marketing digital', responsible: 'Equipe de Marketing', status: 'Em Progresso' as const, priority: 'Média' as const, startDate: '2024-01-01', deadline: '2024-10-31', department: 'Marketing' as const },
  ],
};

const teamMembers = [
  { name: 'Ana Oliveira', role: 'CEO', avatar: '/avatars/01.png', initial: 'AO' },
  { name: 'Carlos Pereira', role: 'CTO', avatar: '/avatars/02.png', initial: 'CP' },
  { name: 'Maria Silva', role: 'Marketing Lead', avatar: '/avatars/03.png', initial: 'MS' },
  { name: 'João Santos', role: 'Head de Vendas', avatar: '/avatars/04.png', initial: 'JS' },
  { name: 'Sofia Costa', role: 'Desenvolvedora Sênior', avatar: '/avatars/05.png', initial: 'SC' },
  { name: 'Miguel Almeida', role: 'Designer de Produto', avatar: '/avatars/06.png', initial: 'MA' },
];


const organizationData: OrganizationData = {
  mission: 'Capacitar empresas com soluções tecnológicas inovadoras que impulsionam o crescimento e a eficiência.',
  vision: 'Ser o parceiro global líder em transformação digital, reconhecido por nosso compromisso com o sucesso do cliente e soluções de ponta.',
  values: ['Inovação', 'Foco no Cliente', 'Integridade', 'Colaboração'],
  perspectives: [
    {
      name: 'Financeira',
      objectives: [
        { id: 'obj-fin-1', name: 'Aumentar a Receita em 20%', description: '', deadline: '2024-12-31', priority: 'Alta', responsible: 'Ana Oliveira', kpis: [kpisData.finance[0]], actionPlans: actionPlansData['obj-fin-1'] || [] },
      ],
    },
    {
      name: 'Cliente',
      objectives: [
         { id: 'obj-cust-1', name: 'Melhorar a Satisfação do Cliente', description: '', deadline: '2024-12-31', priority: 'Alta', responsible: 'Maria Silva', kpis: [kpisData.customer[0]], actionPlans: actionPlansData['obj-cust-1'] || [] },
      ],
    },
    {
      name: 'Processos Internos',
      objectives: [
        { id: 'obj-proc-1', name: 'Automatizar processo de vendas', description: '', deadline: '2024-12-31', priority: 'Média', responsible: 'Carlos Pereira', kpis: kpisData.processes, actionPlans: [] },
      ],
    },
    {
      name: 'Aprendizado e Crescimento',
      objectives: [
        { id: 'obj-learn-1', name: 'Capacitar a Equipe Técnica', description: '', deadline: '2024-12-31', priority: 'Média', responsible: 'Sofia Costa', kpis: kpisData.learning, actionPlans: [] },
      ],
    },
  ],
  teamMembers: teamMembers,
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


const monthlyGoalsData: Record<string, MonthlyGoalData[]> = {
    'kpi-fin-1': [
        { month: 'Jan', planned: 120000, achieved: 125000 },
        { month: 'Fev', planned: 125000, achieved: 130000 },
        { month: 'Mar', planned: 130000, achieved: 128000 },
        { month: 'Abr', planned: 135000, achieved: 140000 },
        { month: 'Mai', planned: 140000, achieved: 138000 },
        { month: 'Jun', planned: 145000, achieved: 142000 },
        { month: 'Jul', planned: 150000, achieved: 155000 },
        { month: 'Ago', planned: 155000, achieved: null },
        { month: 'Set', planned: 160000, achieved: null },
        { month: 'Out', planned: 165000, achieved: null },
        { month: 'Nov', planned: 170000, achieved: null },
        { month: 'Dez', planned: 175000, achieved: null },
    ],
    'kpi-cust-1': [
        { month: 'Jan', planned: 15, achieved: 18 },
        { month: 'Fev', planned: 18, achieved: 16 },
        { month: 'Mar', planned: 20, achieved: 22 },
        { month: 'Abr', planned: 22, achieved: 24 },
        { month: 'Mai', planned: 20, achieved: 19 },
        { month: 'Jun', planned: 25, achieved: 23 },
        { month: 'Jul', planned: 25, achieved: 28 },
        { month: 'Ago', planned: 25, achieved: null },
        { month: 'Set', planned: 25, achieved: null },
        { month: 'Out', planned: 25, achieved: null },
        { month: 'Nov', planned: 25, achieved: null },
        { month: 'Dez', planned: 25, achieved: null },
    ]
};


export function getOrganizationData(): OrganizationData {
  return organizationData;
}

export function getAllActionPlans() {
  const allObjectives = organizationData.perspectives.flatMap(p => p.objectives);
  const allActionPlans = allObjectives.flatMap(o => o.actionPlans);
  return allActionPlans;
}

export function getSwotData(): SWOT {
    return swotData;
}

export function getMonthlyGoals(): Record<string, MonthlyGoalData[]> {
    return monthlyGoalsData;
}
