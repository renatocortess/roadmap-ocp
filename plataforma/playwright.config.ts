import { defineConfig } from '@playwright/test';

/** Usa o pacote de produção ("npm run build") e um banco só dos testes, refeito a cada execução. */
const PORTA = 3399;
export default defineConfig({
  testDir: 'e2e',
  outputDir: 'test-results',
  fullyParallel: true,
  workers: 4,
  use: { baseURL: `http://127.0.0.1:${PORTA}`, channel: 'chrome', locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' },
  webServer: {
    command: 'node e2e/servidor.ts',
    url: `http://127.0.0.1:${PORTA}/api/saude`,
    env: { PORTA: String(PORTA) },
    reuseExistingServer: false,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 3000 },
  },
});
