import type { Role, User } from '../types';

// TODO[backend]: POST /api/auth/login + GET /api/me
export const demoUsers: Record<Role, User> = {
  employee: {
    id: 'u-emp',
    fullName: { ru: 'Хакижанов Мавлон', uz: 'Hakijanov Mavlon' },
    email: 'hakijanov.m@company.uz',
    avatarColor: '#0F766E',
    initials: 'ХМ',
    position: { ru: 'Оператор линии', uz: 'Liniya operatori' },
    department: { ru: 'Производство · цех №2', uz: 'Ishlab chiqarish · sex №2' },
    role: 'employee',
    hiredAt: '2022-11-04',
  },
  manager: {
    id: 'u-mgr',
    fullName: { ru: 'Рустамов Камрон', uz: 'Rustamov Kamron' },
    email: 'rustamov.k@company.uz',
    avatarColor: '#4F46E5',
    initials: 'РК',
    position: { ru: 'Начальник производства', uz: 'Ishlab chiqarish boshligʻi' },
    department: { ru: 'Производство', uz: 'Ishlab chiqarish' },
    role: 'manager',
    hiredAt: '2018-03-15',
  },
  admin: {
    id: 'u-adm',
    fullName: { ru: 'Ахмедова Дилноза', uz: 'Ahmedova Dilnoza' },
    email: 'ahmedova.d@company.uz',
    avatarColor: '#9333EA',
    initials: 'АД',
    position: { ru: 'Главный методист', uz: 'Bosh metodist' },
    department: { ru: 'Учебный центр', uz: 'Oʻquv markazi' },
    role: 'admin',
    hiredAt: '2020-07-21',
  },
};
