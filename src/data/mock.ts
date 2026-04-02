export interface Plot {
  id: string;
  name: string;
  district: string;
  area: number; // in hectares
  status: 'free' | 'processing' | 'sold';
  usage: string;
  utilities: string[];
  price: number; // in KZT
  coordinates: [number, number];
}

export interface Project {
  id: string;
  name: string;
  developer: string;
  status: 'planning' | 'permits' | 'construction' | 'completed';
  progress: number;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
}

export interface PermitStep {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'waiting' | 'blocked';
  authority: string;
  deadline: string;
}

export const PLOTS: Plot[] = [
  {
    id: 'P-001',
    name: 'Участок A-12',
    district: 'Gate District',
    area: 4.5,
    status: 'free',
    usage: 'Жилая застройка (МЖК)',
    utilities: ['Электричество', 'Вода', 'Газ'],
    price: 450000000,
    coordinates: [43.4, 77.0]
  },
  {
    id: 'P-002',
    name: 'Участок B-05',
    district: 'Golden District',
    area: 12.0,
    status: 'processing',
    usage: 'Индустриальный парк',
    utilities: ['Электричество', 'Вода', 'Канализация'],
    price: 1200000000,
    coordinates: [43.42, 77.05]
  },
  {
    id: 'P-003',
    name: 'Участок C-08',
    district: 'Growing District',
    area: 2.1,
    status: 'free',
    usage: 'Коммерческая недвижимость',
    utilities: ['Электричество', 'Связь'],
    price: 320000000,
    coordinates: [43.38, 77.02]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'PRJ-101',
    name: 'Alatau Residential Complex',
    developer: 'BI Group',
    status: 'construction',
    progress: 45,
    budget: 5000000000,
    spent: 2200000000,
    startDate: '2024-01-15',
    endDate: '2025-12-30'
  }
];

export const PERMIT_STEPS: PermitStep[] = [
  { id: 'S1', title: 'АПЗ (Архитектурно-планировочное задание)', status: 'completed', authority: 'Управление архитектуры', deadline: '2024-02-01' },
  { id: 'S2', title: 'Согласование эскизного проекта', status: 'completed', authority: 'Градостроительный совет', deadline: '2024-03-15' },
  { id: 'S3', title: 'Экспертиза ПСД', status: 'in-progress', authority: 'Госэкспертиза', deadline: '2024-05-20' },
  { id: 'S4', title: 'Уведомление о начале СМР', status: 'waiting', authority: 'ГАСК', deadline: '2024-06-01' }
];
