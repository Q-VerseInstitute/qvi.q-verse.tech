import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function qviUsersPlugin() {
  const virtualId = 'virtual:qvi-users';
  const resolvedId = '\0' + virtualId;
  const usersPath = fileURLToPath(new URL('./src/data/users.json', import.meta.url));

  return {
    name: 'qvi-users',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return null;
      const raw = readFileSync(usersPath, 'utf8');
      const users = JSON.parse(raw);
      if (!Array.isArray(users)) {
        throw new Error('src/data/users.json должен содержать массив объектов учётных записей');
      }
      const hashed = users.map((u) => {
        const username = String(u.username ?? '').trim();
        const password = String(u.password ?? '');
        const role = String(u.role ?? 'guest');
        if (!username || !password) {
          throw new Error(`Некорректная учётная запись в src/data/users.json: ${JSON.stringify(u)}`);
        }
        return {
          username,
          displayName: String(u.displayName ?? username),
          role,
          hash: createHash('sha256').update(password).digest('hex'),
        };
      });
      return `export default ${JSON.stringify(hashed)};`;
    },
    handleHotUpdate(ctx) {
      if (ctx.file === usersPath) {
        const mod = ctx.server.moduleGraph.getModuleById(resolvedId);
        if (mod) ctx.server.moduleGraph.invalidateModule(mod);
        ctx.server.ws.send({ type: 'full-reload' });
      }
    },
  };
}

export default defineConfig({
  vite: {
    plugins: [qviUsersPlugin()],
    resolve: {
      alias: {
        '@': '/src',
        '@components': '/src/components',
        '@styles': '/src/styles',
        '@layouts': '/src/layouts',
        '@lib': '/src/lib',
        '@data': '/src/data',
      },
    },
  },
  output: 'static',
  site: 'https://qvi.q-verse.tech/',
});
