import { sha256, setSession, newSessionId } from '@lib/auth';
import { USERS } from '@lib/accounts';

const form = document.querySelector('[data-form="login"]') as HTMLFormElement;
const errorBox = document.querySelector('[data-login-error]') as HTMLElement;
const submitBtn = document.querySelector('[data-login-submit]') as HTMLButtonElement;
const usernameInput = document.getElementById('username') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;

let attempts = 0;
let lockedUntil = 0;

function showError(message: string) {
  errorBox.hidden = false;
  errorBox.innerHTML = `<span>[ACCESS DENIED]</span><span>${message}</span>`;
}

function updateLock() {
  const left = Math.ceil((lockedUntil - Date.now()) / 1000);
  if (left > 0) {
    submitBtn.disabled = true;
    submitBtn.textContent = `Заблокировано (${left}с)`;
  } else {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Войти';
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (Date.now() < lockedUntil) return;
  const username = usernameInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  if (!username || !password) {
    showError('Введите идентификатор и код доступа.');
    return;
  }
  const hash = await sha256(password);
  const account = USERS.find((u) => u.username === username && u.hash === hash);
  if (!account) {
    attempts += 1;
    if (attempts >= 5) {
      lockedUntil = Date.now() + 30000;
      attempts = 0;
      showError('Превышено число попыток. Доступ заблокирован на 30 секунд.');
      const timer = setInterval(() => {
        updateLock();
        if (Date.now() >= lockedUntil) clearInterval(timer);
      }, 1000);
    } else {
      showError('Неверный идентификатор или код доступа.');
    }
    passwordInput.value = '';
    return;
  }
  setSession({
    username: account.username,
    displayName: account.displayName,
    role: account.role,
    sessionId: newSessionId(),
    issuedAt: Date.now(),
  });
  if (account.username === 'reset') {
    location.replace('/reset');
    return;
  }
  const params = new URLSearchParams(location.search);
  const ret = params.get('return');
  location.replace(ret && ret.startsWith('/') ? ret : '/dashboard');
});
