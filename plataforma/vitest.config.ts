import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['apps/*/testes/**/*.test.{ts,tsx}', 'packages/*/testes/**/*.test.ts'],
    testTimeout: 20_000,
    hookTimeout: 40_000,
  },
});
