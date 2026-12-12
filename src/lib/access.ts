import type { Classification, Role } from '@lib/types';

export function classificationMinRole(cls: Classification): Role {
  switch (cls) {
    case 'PUBLIC':
    case 'INTERNAL':
      return 'researcher';
    case 'RESTRICTED':
    case 'SECRET':
      return 'senior';
    case 'TOP SECRET':
      return 'admin';
    default:
      return 'admin';
  }
}

export function isRestrictedDoc(cls: Classification): boolean {
  return cls === 'RESTRICTED' || cls === 'SECRET' || cls === 'TOP SECRET';
}
