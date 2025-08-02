
import { collection, getDocs, doc, getDoc, writeBatch, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { OrganizationData, Perspective, Objective, KPI, ActionPlan, SWOT, TeamMember, MonthlyGoalData } from '../types';

const initialData = {
  mission: 'Capacitar empresas com soluções tecnológicas inovadoras que impulsionam o crescimento e a eficiência.',
  vision: 'Ser o parceiro global líder em transformação digital, reconhecido por nosso compromisso com o sucesso do cliente e soluções de ponta.',
  values: ['Inovação', 'Foco no Cliente', 'Integridade', 'Colaboração'],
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
  }
};


// Function to seed the database with initial data
export async function seedDatabase() {
  const batch = writeBatch(db);
  const organizationDocRef = doc(db, 'organization', 'details');

  // Check if data already exists
  const docSnap = await getDoc(organizationDocRef);
  if (docSnap.exists()) {
    console.log("Database already seeded.");
    return;
  }

  // Seed organization details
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

  await batch.commit();
  console.log("Database seeded successfully!");
}


export async function getOrganizationData(): Promise<Omit<OrganizationData, 'perspectives' | 'teamMembers'>> {
  const docRef = doc(db, 'organization', 'details');
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data() as OrganizationData;
  } else {
    // If no data, seed it first
    await seedDatabase();
    const newSnap = await getDoc(docRef);
    return newSnap.data() as OrganizationData;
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
  if(teamSnapshot.empty) {
      await seedDatabase();
      const newSnapshot = await getDocs(teamCol);
      return newSnapshot.docs.map(d => ({ id: d.id, ...d.data()} as TeamMember));
  }
  return teamSnapshot.docs.map(d => ({ id: d.id, ...d.data()} as TeamMember));
}

export async function getSwotData(): Promise<SWOT> {
  const swotCol = collection(db, 'swot');
  const swotSnapshot = await getDocs(swotCol);
  
  if (swotSnapshot.empty) {
    await seedDatabase();
    const newSnapshot = await getDocs(swotCol);
     return newSnapshot.docs.reduce((acc, doc) => {
        const data = doc.data();
        acc[data.category as keyof SWOT].push({ id: doc.id, ...data } as any);
        return acc;
    }, { strengths: [], weaknesses: [], opportunities: [], threats: [] } as SWOT);
  }

  return swotSnapshot.docs.reduce((acc, doc) => {
      const data = doc.data();
      if(data.category) {
        acc[data.category as keyof SWOT].push({ id: doc.id, ...data } as any);
      }
      return acc;
  }, { strengths: [], weaknesses: [], opportunities: [], threats: [] } as SWOT);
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


export function getMonthlyGoals(): Record<string, MonthlyGoalData[]> {
    return {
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
}
