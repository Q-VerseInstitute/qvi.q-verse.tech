import { getSession, clearSession, CLEARANCE, ROLE_LABEL } from '@lib/auth';
import { pad } from '@lib/format';

const session = getSession();

function setFields(field: string, text: string) {
  document.querySelectorAll(`[data-field="${field}"]`).forEach((el) => {
    el.textContent = text;
  });
}

if (session) {
  setFields('user-name', session.displayName);
  setFields('user-role', ROLE_LABEL[session.role] ?? session.role.toUpperCase());
  setFields('user-clearance', String(CLEARANCE[session.role] ?? 0));
  setFields('session-id', session.sessionId);
}

function tick() {
  const now = new Date();
  const ts = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours(),
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  setFields('system-time', ts);
}
tick();
setInterval(tick, 1000);

document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    clearSession();
    location.replace('/login');
  });
});

const menuBtn = document.querySelector('[data-action="menu"]');
const sidebar = document.querySelector('.sidebar');
if (menuBtn && sidebar) {
  menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  sidebar.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('a')) sidebar.classList.remove('open');
  });
}
