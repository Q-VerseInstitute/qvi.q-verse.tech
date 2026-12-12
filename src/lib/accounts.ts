import type { Role } from '@lib/types';
import rawUsers from 'virtual:qvi-users';

export interface UserAccount {
  username: string;
  displayName: string;
  role: Role;
  hash: string;
}

export const USERS: UserAccount[] = rawUsers as unknown as UserAccount[];
