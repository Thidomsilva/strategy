

import { collection, getDocs, doc, getDoc, writeBatch, addDoc, updateDoc, deleteDoc, setDoc, terminate } from 'firebase/firestore';
import { db } from './firebase';
import type { OrganizationData, Perspective, Objective, KPI, ActionPlan, SWOT, TeamMember, MonthlyGoalData } from '../types';

const initialData = {
  mission: 'Capacitar empresas com soluções tecnológicas inovadoras que impulsionam o crescimento e a eficiência.',
  vision: 'Ser o parceiro global líder em transformação digital, reconhecido por nosso compromisso com o sucesso do cliente e soluções de ponta.',
  values: ['Inovação', 'Foco no Cliente', 'Integridade', 'Colaboração'],
  perspectives: [
    {
      name: 'Financeira',
      objectives: [
        {
          name: 'Aumentar a Receita Anual em 20%',
          description: 'Expandir a base de clientes e aumentar o ticket médio.',
          responsible: 'João Santos',
          priority: 'Alta',
          deadline: new Date(new Date().getFullYear() + 1, 11, 31).toISOString(),
          kpis: [
            { id: 'kpi-fin-1', name: 'Receita Bruta Mensal', target: 150000, current: 125000, unit: 'currency' },
            { id: 'kpi-fin-2', name: 'Lucro Líquido', target: 25000, current: 18000, unit: 'currency' },
          ],
          actionPlans: [
            { id: 'ap-fin-1', name: 'Campanha de Marketing Digital', responsible: 'Maria Silva', status: 'Em Progresso', priority: 'Alta', startDate: new Date().toISOString(), deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(), department: 'Marketing' },
          ]
        }
      ]
    },
    {
      name: 'Cliente',
      objectives: [
        {
          name: 'Aumentar a Satisfação do Cliente (NPS) para 80',
          description: 'Melhorar o suporte e a experiência do usuário.',
          responsible: 'Ana Oliveira',
          priority: 'Alta',
          deadline: new Date(new Date().getFullYear() + 1, 11, 31).toISOString(),
          kpis: [
            { id: 'kpi-cust-1', name: 'Novos Clientes por Mês', target: 25, current: 18, unit: 'number' },
            { id: 'kpi-cust-2', name: 'NPS (Net Promoter Score)', target: 80, current: 72, unit: 'number' },
          ],
          actionPlans: [
             { id: 'ap-cust-1', name: 'Implementar Chatbot de Suporte', responsible: 'Carlos Pereira', status: 'Planejado', priority: 'Média', startDate: new Date().toISOString(), deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), department: 'TI' },
          ]
        }
      ]
    },
    {
      name: 'Processos Internos',
      objectives: [
        {
          name: 'Reduzir o Tempo de Entrega do Projeto em 15%',
          description: 'Otimizar o fluxo de trabalho e automação.',
          responsible: 'Carlos Pereira',
          priority: 'Média',
          deadline: new Date(new Date().getFullYear() + 1, 11, 31).toISOString(),
          kpis: [
             { id: 'kpi-proc-1', name: 'Tempo Médio de Ciclo do Projeto', target: 45, current: 53, unit: 'days' },
          ],
          actionPlans: []
        }
      ]
    },
    {
      name: 'Aprendizado e Crescimento',
      objectives: [
        {
          name: 'Aumentar a Capacitação da Equipe em Novas Tecnologias',
          description: 'Oferecer treinamentos e certificações.',
          responsible: 'Ana Oliveira',
          priority: 'Média',
          deadline: new Date(new Date().getFullYear() + 1, 11, 31).toISOString(),
          kpis: [
            { id: 'kpi-learn-1', name: '% de Colaboradores Certificados', target: 80, current: 65, unit: 'percentage' },
          ],
          actionPlans: []
        }
      ]
    }
  ],
  teamMembers: [
    { name: 'Ana Oliveira', role: 'CEO', avatar: '/avatars/01.png', initial: 'AO' },
    { name: 'Carlos Pereira', role: 'CTO', avatar: '/avatars/02.png', initial: 'CP' },
    { name: 'Maria Silva', role: 'Marketing Lead', avatar: '/avatars/03.png', initial: 'MS' },
    { name: 'João Santos', role: 'Head de Vendas', avatar: '/avatars/04.png', initial: 'JS' },
    { name: 'Sofia Costa', role: 'Desenvolvedora Sênior', avatar: '/avatars/05.png', initial: 'SC' },
    { name: 'Miguel Almeida', role: 'Designer de Produto', avatar: '/avatars/06.png', initial: 'MA' },
  ],
  swot: {
    strengths: [
      { id: 's1', title: 'Equipe Altamente Qualificada', description: 'Engenheiros e especialistas com vasta experiência de mercado.' },
      { id: 's2', title: 'Marca Reconhecida', description: 'Forte presença no mercado nacional e prêmios de inovação.' },
    ],
    weaknesses: [
      { id: 'w1', title: 'Processos Manuais', description: 'Algumas áreas ainda dependem de processos manuais, gerando lentidão.' },
    ],
    opportunities: [
      { id: 'o1', title: 'Expansão para a América Latina', description: 'Mercado em crescimento com pouca concorrência qualificada.' },
    ],
    threats: [
      { id: 't1', title: 'Novos Concorrentes Internacionais', description: 'Empresas asiáticas estão entrando no mercado com preços agressivos.' },
    ],
  },
  monthlyGoals: {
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
  }
};


// Function to seed the database with initial data
export async function seedDatabase() {
  
  console.log("Seeding database...");
  const seedingControlDocRef = doc(db, 'internal', 'seedingControl');
  
  try {
    const controlDoc = await getDoc(seedingControlDocRef);
    if (controlDoc.exists()) {
      console.log("Database already seeded. Skipping.");
      throw new Error("O banco de dados já foi populado com os dados iniciais.");
    }
  } catch (error: any) {
    // If getting the doc fails because of 'not-found', it means the database itself doesn't exist yet.
    // This is expected on the first run, so we can ignore this specific error and proceed.
    // For other errors, we re-throw them.
    if (!error.message.includes('NOT_FOUND')) {
      throw error;
    }
    console.log("Firestore database not found, proceeding with seeding...");
  }


  const batch = writeBatch(db);

  // Seed organization details
  const organizationDocRef = doc(db, 'organization', 'details');
  batch.set(organizationDocRef, {
    mission: initialData.mission,
    vision: initialData.vision,
    values: initialData.values,
  });

  // Seed team members
  initialData.teamMembers.forEach(member => {
    const memberDocRef = doc(collection(db, 'teamMembers'));
    batch.set(memberDocRef, member);
  });
  
  // Seed SWOT
  Object.entries(initialData.swot).forEach(([category, items]) => {
      items.forEach(item => {
        const swotDocRef = doc(collection(db, 'swot'));
        batch.set(swotDocRef, { ...item, category });
      })
  })
  
    // Seed Monthly Goals
  Object.entries(initialData.monthlyGoals).forEach(([kpiId, goals]) => {
    const kpiGoalsColRef = collection(db, 'kpis', kpiId, 'monthlyGoals');
    goals.forEach(goalData => {
        const goalDocRef = doc(kpiGoalsColRef, goalData.month);
        batch.set(goalDocRef, goalData);
    });
  });

  // Seed Perspectives and subcollections
  for (const p of initialData.perspectives) {
    const perspectiveDocRef = doc(collection(db, 'perspectives'));
    const { objectives, ...perspectiveData } = p;
    batch.set(perspectiveDocRef, perspectiveData);

    for (const o of objectives) {
        const objectiveDocRef = doc(collection(db, `perspectives/${perspectiveDocRef.id}/objectives`));
        const { kpis, actionPlans, ...objectiveData } = o;
        batch.set(objectiveDocRef, objectiveData);

        for (const kpi of kpis) {
            const kpiDocRef = doc(collection(db, `perspectives/${perspectiveDocRef.id}/objectives/${objectiveDocRef.id}/kpis`));
            batch.set(kpiDocRef, kpi);
        }

        for (const ap of actionPlans) {
            const apDocRef = doc(collection(db, `perspectives/${perspectiveDocRef.id}/objectives/${objectiveDocRef.id}/actionPlans`));
            batch.set(apDocRef, ap);
        }
    }
  }

  // Set the seeding control document
  batch.set(seedingControlDocRef, { seeded: true, seededAt: new Date().toISOString() });

  try {
    await batch.commit();
    console.log("Database seeded successfully!");
  } catch (error: any) {
    console.error("Error committing batch:", error);
     if (error.code === 'permission-denied' || error.message.includes('permission-denied') || error.message.includes('unauthenticated')) {
        throw new Error("Erro de permissão ao escrever no banco. Verifique suas Regras de Segurança no Console do Firebase para permitir escritas não autenticadas durante a configuração inicial (ex: 'allow read, write: if true;').");
    }
     if (error.code === 'not-found' || error.message.includes('NOT_FOUND')) {
        throw new Error("Ainda não foi possível conectar ao Firestore. Se você acabou de criar o banco de dados, por favor, aguarde alguns minutos para a configuração ser finalizada e tente novamente.");
     }
    throw error;
  }
}


export async function getOrganizationData(): Promise<Omit<OrganizationData, 'perspectives' | 'teamMembers'>> {
  const docRef = doc(db, 'organization', 'details');
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data() as OrganizationData;
  } else {
    throw new Error("Organization details not found! Please seed the database first.");
  }
}

export async function getPerspectives(): Promise<Perspective[]> {
    const perspectivesCol = collection(db, 'perspectives');
    const perspectivesSnapshot = await getDocs(perspectivesCol);
    const perspectivesList = perspectivesSnapshot.docs.map(d => ({ id: d.id, ...d.data() } as Perspective));

    for (const perspective of perspectivesList) {
        const objectivesCol = collection(db, `perspectives/${perspective.id}/objectives`);
        const objectivesSnapshot = await getDocs(objectivesCol);
        perspective.objectives = objectivesSnapshot.docs.map(d => ({ id: d.id, ...d.data(), kpis: [], actionPlans: [] } as Objective));

        for (const objective of perspective.objectives) {
             const kpisCol = collection(db, `perspectives/${perspective.id}/objectives/${objective.id}/kpis`);
             const kpisSnapshot = await getDocs(kpisCol);
             objective.kpis = kpisSnapshot.docs.map(d => ({ id: d.id, ...d.data() } as KPI));
            
             const actionPlansCol = collection(db, `perspectives/${perspective.id}/objectives/${objective.id}/actionPlans`);
             const actionPlansSnapshot = await getDocs(actionPlansCol);
             objective.actionPlans = actionPlansSnapshot.docs.map(d => ({ id: d.id, ...d.data() } as ActionPlan));
        }
    }
    return perspectivesList;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const teamCol = collection(db, 'teamMembers');
  const teamSnapshot = await getDocs(teamCol);
  return teamSnapshot.docs.map(d => ({ id: d.id, ...d.data()} as TeamMember));
}

export async function getSwotData(): Promise<SWOT> {
  const swotCol = collection(db, 'swot');
  const swotSnapshot = await getDocs(swotCol);
  
  const swotData = { strengths: [], weaknesses: [], opportunities: [], threats: [] } as SWOT;

  swotSnapshot.docs.forEach((doc) => {
      const data = doc.data();
      const category = data.category as keyof SWOT;
      if (category && swotData[category]) {
        swotData[category].push({ id: doc.id, ...data } as any);
      }
  });

  return swotData;
}


export async function getAllActionPlans(): Promise<ActionPlan[]> {
    const perspectives = await getPerspectives();
    return perspectives.flatMap(p => p.objectives.flatMap(o => o.actionPlans));
}

export async function addObjective(perspectiveId: string, objective: Omit<Objective, 'id' | 'kpis' | 'actionPlans'>): Promise<string> {
    const objectivesCol = collection(db, `perspectives/${perspectiveId}/objectives`);
    const docRef = await addDoc(objectivesCol, objective);
    return docRef.id;
}


export async function addSwotItem(category: keyof SWOT, item: Omit<any, 'id' | 'category'>): Promise<string> {
    const swotCol = collection(db, 'swot');
    const docRef = await addDoc(swotCol, { ...item, category });
    return docRef.id;
}

export async function updateSwotItem(itemId: string, item: { title: string }): Promise<void> {
    const docRef = doc(db, 'swot', itemId);
    await updateDoc(docRef, item);
}

export async function deleteSwotItem(itemId: string): Promise<void> {
    const docRef = doc(db, 'swot', itemId);
    await deleteDoc(docRef);
}


export async function getMonthlyGoals(): Promise<Record<string, MonthlyGoalData[]>> {
    // In a real application, you would fetch this from Firestore.
    // For now, this mimics fetching all goals for all KPIs.
    const allKpis = (await getPerspectives()).flatMap(p => p.objectives.flatMap(o => o.kpis));
    const allGoals: Record<string, MonthlyGoalData[]> = {};

    for (const kpi of allKpis) {
        const goalsColRef = collection(db, 'kpis', kpi.id, 'monthlyGoals');
        try {
            const goalsSnapshot = await getDocs(goalsColRef);
            if (!goalsSnapshot.empty) {
                allGoals[kpi.id] = goalsSnapshot.docs.map(d => d.data() as MonthlyGoalData);
            } else {
                 allGoals[kpi.id] = [];
            }
        } catch (error) {
            console.warn(`Could not fetch monthly goals for KPI ${kpi.id}:`, error);
            allGoals[kpi.id] = [];
        }
    }
    
    return allGoals;
}
