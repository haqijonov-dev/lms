import type { Department } from '../types';

// TODO[backend]: GET /api/org/departments  — иерархия с подсчётом completion
export const departments: Department[] = [
  {
    id: 'hq',
    name: { ru: 'Предприятие · головной офис', uz: 'Korxona · bosh ofis' },
    headcount: 1247,
    completionPct: 68,
  },
  {
    id: 'prod',
    name: { ru: 'Производство', uz: 'Ishlab chiqarish' },
    parentId: 'hq',
    headcount: 599,
    completionPct: 81,
  },
  {
    id: 'prod-1',
    name: { ru: 'Производство · цех №1', uz: 'Ishlab chiqarish · sex №1' },
    parentId: 'prod',
    headcount: 312,
    completionPct: 92,
  },
  {
    id: 'prod-2',
    name: { ru: 'Производство · цех №2', uz: 'Ishlab chiqarish · sex №2' },
    parentId: 'prod',
    headcount: 287,
    completionPct: 74,
  },
  {
    id: 'logistics',
    name: { ru: 'Логистика и склад', uz: 'Logistika va ombor' },
    parentId: 'hq',
    headcount: 148,
    completionPct: 85,
  },
  {
    id: 'purchase',
    name: { ru: 'Закупки', uz: 'Xaridlar' },
    parentId: 'hq',
    headcount: 52,
    completionPct: 62,
  },
  {
    id: 'finance',
    name: { ru: 'Финансы и бухгалтерия', uz: 'Moliya va buxgalteriya' },
    parentId: 'hq',
    headcount: 73,
    completionPct: 54,
  },
  {
    id: 'geo',
    name: { ru: 'Геолого-разведка', uz: 'Geologik qidiruv' },
    parentId: 'hq',
    headcount: 94,
    completionPct: 47,
  },
  {
    id: 'safety',
    name: { ru: 'Безопасность труда', uz: 'Mehnat xavfsizligi' },
    parentId: 'hq',
    headcount: 38,
    completionPct: 31,
  },
  {
    id: 'other',
    name: { ru: 'Прочие подразделения', uz: 'Boshqa boʻlinmalar' },
    parentId: 'hq',
    headcount: 243,
    completionPct: 70,
  },
];
