export type Role = 'guest' | 'researcher' | 'senior' | 'admin';

export const ROLES: Role[] = ['guest', 'researcher', 'senior', 'admin'];

export const CLEARANCE: Record<Role, number> = {
  guest: 0,
  researcher: 1,
  senior: 2,
  admin: 3,
};

export const ROLE_LABEL: Record<Role, string> = {
  guest: 'ГОСТЬ',
  researcher: 'ИССЛЕДОВАТЕЛЬ',
  senior: 'СТАРШИЙ ИССЛЕДОВАТЕЛЬ',
  admin: 'АДМИНИСТРАТОР',
};

export interface Session {
  username: string;
  displayName: string;
  role: Role;
  sessionId: string;
  issuedAt: number;
}

const SESSION_KEY = 'qvi.session';

export function getSession(): Session | null {
  if (typeof localStorage === 'undefined') return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Session;
    if (!parsed || typeof parsed.role !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function newSessionId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
