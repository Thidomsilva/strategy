import type { OrganizationData } from './types';

const organizationData: OrganizationData = {
  mission: 'To empower businesses with innovative technology solutions that drive growth and efficiency.',
  vision: 'To be the leading global partner for digital transformation, recognized for our commitment to customer success and cutting-edge solutions.',
  values: ['Innovation', 'Customer Centricity', 'Integrity', 'Collaboration'],
  perspectives: [
    {
      name: 'Financial',
      objectives: [
        {
          id: 'obj-fin-1',
          name: 'Increase Annual Revenue by 15%',
          kpis: [
            { id: 'kpi-fin-1', name: 'Revenue Growth Rate', target: 15, current: 12, unit: 'percentage' },
            { id: 'kpi-fin-2', name: 'Net Profit Margin', target: 20, current: 18, unit: 'percentage' },
          ],
          actionPlans: [
            { id: 'ap-fin-1', name: 'Launch new marketing campaign for Q3', responsible: 'Jane Doe', status: 'In Progress', priority: 'High', deadline: '2024-09-30', department: 'Marketing' },
            { id: 'ap-fin-2', name: 'Expand sales team in emerging markets', responsible: 'John Smith', status: 'Not Started', priority: 'Medium', deadline: '2024-10-31', department: 'HR' },
          ],
        },
      ],
    },
    {
      name: 'Customer',
      objectives: [
        {
          id: 'obj-cust-1',
          name: 'Improve Customer Satisfaction Score (CSAT)',
          kpis: [
            { id: 'kpi-cust-1', name: 'CSAT Score', target: 90, current: 85, unit: 'percentage' },
            { id: 'kpi-cust-2', name: 'Customer Churn Rate', target: 5, current: 8, unit: 'percentage' },
          ],
          actionPlans: [
            { id: 'ap-cust-1', name: 'Implement 24/7 customer support chat', responsible: 'Emily White', status: 'Completed', priority: 'High', deadline: '2024-05-31', department: 'Operations' },
            { id: 'ap-cust-2', name: 'Develop a customer loyalty program', responsible: 'Jane Doe', status: 'In Progress', priority: 'Medium', deadline: '2024-11-30', department: 'Marketing' },
          ],
        },
      ],
    },
    {
      name: 'Internal Processes',
      objectives: [
        {
          id: 'obj-int-1',
          name: 'Optimize Product Development Cycle',
          kpis: [
            { id: 'kpi-int-1', name: 'Average time to market for new features', target: 30, current: 45, unit: 'days' },
          ],
          actionPlans: [
            { id: 'ap-int-1', name: 'Adopt agile development methodology across all teams', responsible: 'Mike Brown', status: 'In Progress', priority: 'High', deadline: '2024-12-31', department: 'IT' },
            { id: 'ap-int-2', name: 'Invest in new DevOps automation tools', responsible: 'Chris Green', status: 'Not Started', priority: 'High', deadline: '2025-01-31', department: 'Finance' },
          ],
        },
      ],
    },
    {
      name: 'Learning & Growth',
      objectives: [
        {
          id: 'obj-lg-1',
          name: 'Enhance Employee Skills in AI Technologies',
          kpis: [
            { id: 'kpi-lg-1', name: 'Percentage of employees with AI certification', target: 40, current: 15, unit: 'percentage' },
          ],
          actionPlans: [
            { id: 'ap-lg-1', name: 'Subsidize AI certification courses for employees', responsible: 'John Smith', status: 'In Progress', priority: 'Medium', deadline: '2024-12-31', department: 'HR' },
          ],
        },
      ],
    },
  ],
};

export function getOrganizationData(): OrganizationData {
  return organizationData;
}

export function getAllActionPlans() {
    return organizationData.perspectives.flatMap(p => p.objectives).flatMap(o => o.actionPlans);
}
