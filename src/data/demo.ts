export type Expense = {
  id: number
  description: string
  category: string
  date: string
  amount: number
}

export type Project = {
  id: number
  name: string
  location: string
  budget: number
  spent: number
  progress: number
  status: 'Em curso' | 'Concluída'
  startDate: string
  expectedEnd: string
  expenses: Expense[]
}

export const projects: Project[] = [
  {
    id: 1, name: 'Moradia em Almada', location: 'Almada, Setúbal',
    budget: 80000, spent: 33600, progress: 42, status: 'Em curso',
    startDate: '04 Nov 2026', expectedEnd: '28 Fev 2027',
    expenses: [
      { id: 1, description: 'Compra de cimento', category: 'Materiais', date: '04 Nov 2026', amount: 1850 },
      { id: 2, description: 'Serviços de canalização', category: 'Mão de obra', date: '08 Nov 2026', amount: 3200 },
      { id: 3, description: 'Aluguer de equipamento', category: 'Equipamento', date: '12 Nov 2026', amount: 650 },
    ],
  },
  {
    id: 2, name: 'Remodelação Lisboa', location: 'Lisboa',
    budget: 42000, spent: 21000, progress: 76, status: 'Em curso',
    startDate: '12 Set 2026', expectedEnd: '15 Jan 2027',
    expenses: [{ id: 4, description: 'Materiais elétricos', category: 'Materiais', date: '10 Nov 2026', amount: 2100 }],
  },
  {
    id: 3, name: 'Edifício Setúbal', location: 'Setúbal',
    budget: 125000, spent: 125000, progress: 100, status: 'Concluída',
    startDate: '03 Mar 2026', expectedEnd: '30 Out 2026',
    expenses: [{ id: 5, description: 'Pintura final', category: 'Acabamentos', date: '28 Out 2026', amount: 4800 }],
  },
  {
    id: 4, name: 'Moradia Cascais', location: 'Cascais',
    budget: 95000, spent: 17100, progress: 18, status: 'Em curso',
    startDate: '01 Dez 2026', expectedEnd: '30 Jun 2027',
    expenses: [],
  },
]
