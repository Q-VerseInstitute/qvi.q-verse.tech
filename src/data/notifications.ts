import type { SystemNotification } from '@lib/types';

export const NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'NTF-119',
    level: 'WARNING',
    title: '[QVI::WARNING] Расхождение целостности',
    message: 'Обнаружено расхождение контрольной суммы в архивной записи LYR-003. Запущена повторная проверка.',
    timestamp: '2026-12-11T15:58:41',
    acknowledged: false,
  },
  {
    id: 'NTF-118',
    level: 'WARNING',
    title: '[QVI::CRITICAL] Эксперимент EXP-01.2',
    message: 'Частичная потеря контроля над системой. Соблюдайте протокол изоляции при работе с LYR-102.',
    timestamp: '2026-12-10T22:41:55',
    acknowledged: false,
  },
  {
    id: 'NTF-117',
    level: 'CRITICAL',
    title: '[QVI::CRITICAL] Эксперимент EXP-01.2',
    message: 'Частичная потеря контроля над системой. Соблюдайте протокол изоляции при работе с LYR-005.',
    timestamp: '2026-12-10T22:41:55',
    acknowledged: false,
  },
  {
    id: 'NTF-116',
    level: 'INFO',
    title: '[QVI::LOG] Синхронизация завершена',
    message: 'Реестр слоёв синхронизирован с QVI-CORE. Все системы работают в штатном режиме.',
    timestamp: '2026-12-11T16:32:04',
    acknowledged: true,
  },
  {
    id: 'NTF-115',
    level: 'WARNING',
    title: '[QVI::WARNING] Запрос доступа',
    message: 'Зафиксирована попытка доступа к засекреченным материалам с недостаточным уровнем допуска.',
    timestamp: '2026-12-09T23:52:17',
    acknowledged: true,
  },
  {
    id: 'NTF-120',
    level: 'INFO',
    title: '[QVI::NOTICE] Технические работы – EXP-01.2',
    message: 'В рамках экспериментальной программы EXP-01.2 запланировано проведение технических работ. На период обслуживания отдельные системы эксперимента могут быть временно недоступны. Просим сотрудников учитывать это при планировании исследовательской деятельности. Дополнительная информация о начале и завершении работ будет опубликована отдельно.',
    timestamp: '2026-12-14T20:09:00',
    acknowledged: false,
  },
];
