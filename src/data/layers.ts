import type { Layer } from '@lib/types';
const today = new Date().toLocaleDateString();

export const LAYERS: Layer[] = [
  {
    id: 'LYR-001',
    designation: 'PRIMARY STABLE LAYER',
    name: 'CONTROL',
    description:
      'Первичный стабильный слой. Опорная реальность, относительно которой калибруются все остальные слои. Состояние номинальное.',
    stability: 'STABLE',
    classification: 'INTERNAL',
    experiments: ['EXP-00'],
    discovered: '2025-07-12',
    lastObserved: today,
    personnel: ['P-000', 'P-003', 'P-042', 'P-055', 'P-062', 'P-107', 'P-085','P-129', 'P-153', 'P-171'],
    documents: ['DOC-001-0'],
  },
  {
    id: 'LYR-002',
    designation: 'PRIMARY DAMAGED LAYER',
    name: 'CONTROL-Nether',
    description:
      '[DATA EXPUNGED]',
    stability: 'CRITICAL',
    classification: 'INTERNAL',
    experiments: ['EXP-00'],
    discovered: '2025-07-12',
    lastObserved: today,
    personnel: ['P-000', 'P-003', 'P-042', 'P-055', 'P-062', 'P-107', 'P-085','P-129', 'P-153', 'P-171'],
    documents: [],
  },
  {
    id: 'LYR-003',
    designation: 'PRIMARY UNSTABLE SPACE',
    name: 'CONTROL-End',
    description:
      '[DATA EXPUNGED]',
    stability: 'UNSTABLE',
    classification: 'INTERNAL',
    experiments: ['EXP-00'],
    discovered: '2025-07-20',
    lastObserved: today,
    personnel: ['P-000', 'P-003', 'P-042', 'P-055', 'P-062', 'P-107', 'P-085','P-129', 'P-153', 'P-171', 'P-188'],
    documents: [],
  },
  {
    id: 'LYR-005',
    designation: 'EXPERIMENTAL LAYER',
    name: 'ETERNAL_WINTER-UnderWorld',
    description:
      '[NO DATA]',
    stability: 'CRITICAL',
    classification: 'RESTRICTED',
    experiments: ['EXP-01', 'EXP-01.2'],
    discovered: '2026-12-13',
    lastObserved: today,
    personnel: ['P-000', 'P-003', 'P-042', 'P-055', 'P-062', 'P-107', 'P-085', 'P-129', 'P-153', 'P-171', 'P-036'],
    documents: [],
  },
  {
    id: 'LYR-102',
    designation: 'EXPERIMENTAL LAYER',
    name: 'ETERNAL_WINTER',
    description:
      'Экспериментальный слой с зацикленным зимним климатическим режимом. Наблюдаются локальные аномалии термодинамики. Находится под активной стабилизацией.',
    stability: 'UNSTABLE',
    classification: 'RESTRICTED',
    experiments: ['EXP-01', 'EXP-01.2'],
    discovered: '2026-04-20',
    lastObserved: today,
    personnel: ['P-000', 'P-003', 'P-042', 'P-055', 'P-062', 'P-107', 'P-085', 'P-129', 'P-153', 'P-171', 'P-036'],
    documents: ['DOC-102-0', 'DOC-102-1'],
  },
  {
    id: 'LYR-999',
    designation: 'FRACTURED LAYER CLUSTER',
    name: 'ETERNAL_WINTER-InfiniteWorlds',
    description:
      'Кластер фрагментированных и неконтролируемых слоёв. Число активных фрагментов нестабильно. Доступ запрещён без прямого распоряжения дирекции.',
    stability: 'CRITICAL',
    classification: 'SECRET',
    experiments: ['EXP-01'],
    discovered: '2026-04-20',
    lastObserved: '2026-05-29',
    personnel: ['P-000', 'P-003', 'P-042', 'P-091', 'P-188'],
    documents: ['DOC-102-0'],
  },
];
