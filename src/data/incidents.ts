import type { Incident } from '@lib/types';

export const INCIDENTS: Incident[] = [
  {
    id: 'INC-2026-041',
    severity: 'HIGH',
    layer: 'LYR-003',
    date: '2026-12-09',
    description:
      'Зафиксирован каскадный отказ фрагмента архивного слоя LYR-003. Часть архивных записей повреждена. Причина устанавливается.',
    personnel: ['P-002', 'P-005'],
    casualties: null,
    status: 'OPEN',
    related: ['INC-2026-039'],
  },
  {
    id: 'INC-2026-039',
    severity: 'CRITICAL',
    layer: 'LYR-005',
    date: '2026-11-28',
    description:
      'Несанкционированная активация фрагмента кластера LYR-005. Локальная потеря контроля над системой наблюдения. Фрагмент изолирован.',
    personnel: ['P-001', 'P-002'],
    casualties: 0,
    status: 'CONTAINED',
    related: ['INC-2026-041'],
  },
  {
    id: 'INC-2026-012',
    severity: 'MODERATE',
    layer: 'LYR-002',
    date: '2026-09-17',
    description:
      'Аномальная термодинамическая вспышка в LYR-002. Стабилизация проведена в штатном режиме, отклонение от нормы сохраняется в пределах допуска.',
    personnel: ['P-004'],
    casualties: null,
    status: 'RESOLVED',
    related: [],
  },
];
