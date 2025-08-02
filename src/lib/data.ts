import type { OrganizationData, SWOT, MonthlyGoal } from './types';

const organizationData: OrganizationData = {
  mission: 'Capacitar empresas com soluções tecnológicas inovadoras que impulsionam o crescimento e a eficiência.',
  vision: 'Ser o parceiro global líder em transformação digital, reconhecido por nosso compromisso com o sucesso do cliente e soluções de ponta.',
  values: ['Inovação', 'Foco no Cliente', 'Integridade', 'Colaboração'],
  perspectives: [
    {
      name: 'Financeira',
      objectives: [
        {
          id: 'obj-fin-1',
          name: 'Aumentar a Receita Anual em 15%',
          kpis: [
            { id: 'kpi-fin-1', name: 'Taxa de Crescimento da Receita', target: 15, current: 12, unit: 'percentage' },
            { id: 'kpi-fin-2', name: 'Margem de Lucro Líquida', target: 20, current: 18, unit: 'percentage' },
          ],
          actionPlans: [
            { id: 'ap-fin-1', name: 'Lançar nova campanha de marketing para o T3', responsible: 'Maria Silva', status: 'Em Progresso', priority: 'Alta', deadline: '2024-09-30', department: 'Marketing' },
            { id: 'ap-fin-2', name: 'Expandir equipe de vendas em mercados emergentes', responsible: 'João Santos', status: 'Não Iniciado', priority: 'Média', deadline: '2024-10-31', department: 'RH' },
          ],
        },
      ],
    },
    {
      name: 'Cliente',
      objectives: [
        {
          id: 'obj-cust-1',
          name: 'Melhorar a Pontuação de Satisfação do Cliente (CSAT)',
          kpis: [
            { id: 'kpi-cust-1', name: 'Pontuação CSAT', target: 90, current: 85, unit: 'percentage' },
            { id: 'kpi-cust-2', name: 'Taxa de Churn de Clientes', target: 5, current: 8, unit: 'percentage' },
          ],
          actionPlans: [
            { id: 'ap-cust-1', name: 'Implementar chat de suporte ao cliente 24/7', responsible: 'Ana Oliveira', status: 'Concluído', priority: 'Alta', deadline: '2024-05-31', department: 'Operações' },
            { id: 'ap-cust-2', name: 'Desenvolver um programa de fidelidade do cliente', responsible: 'Maria Silva', status: 'Em Progresso', priority: 'Média', deadline: '2024-11-30', department: 'Marketing' },
          ],
        },
      ],
    },
    {
      name: 'Processos Internos',
      objectives: [
        {
          id: 'obj-int-1',
          name: 'Otimizar o Ciclo de Desenvolvimento de Produto',
          kpis: [
            { id: 'kpi-int-1', name: 'Tempo médio para o mercado de novas funcionalidades', target: 30, current: 45, unit: 'days' },
          ],
          actionPlans: [
            { id: 'ap-int-1', name: 'Adotar metodologia de desenvolvimento ágil em todas as equipes', responsible: 'Carlos Pereira', status: 'Em Progresso', priority: 'Alta', deadline: '2024-12-31', department: 'TI' },
            { id: 'ap-int-2', name: 'Investir em novas ferramentas de automação DevOps', responsible: 'José Costa', status: 'Não Iniciado', priority: 'Alta', deadline: '2025-01-31', department: 'Financeiro' },
          ],
        },
      ],
    },
    {
      name: 'Aprendizado e Crescimento',
      objectives: [
        {
          id: 'obj-lg-1',
          name: 'Aprimorar as Habilidades dos Funcionários em Tecnologias de IA',
          kpis: [
            { id: 'kpi-lg-1', name: 'Percentual de funcionários com certificação em IA', target: 40, current: 15, unit: 'percentage' },
          ],
          actionPlans: [
            { id: 'ap-lg-1', name: 'Subsidiar cursos de certificação em IA para funcionários', responsible: 'João Santos', status: 'Em Progresso', priority: 'Média', deadline: '2024-12-31', department: 'RH' },
          ],
        },
      ],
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
  return organizationData;
}

export function getAllActionPlans() {
    return organizationData.perspectives.flatMap(p => p.objectives).flatMap(o => o.actionPlans);
}

export function getSwotData(): SWOT {
    return swotData;
}

export function getMonthlyGoals(): MonthlyGoal[] {
    return monthlyGoalsData;
}
