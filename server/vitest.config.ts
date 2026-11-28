import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Headroom for slow machines running the whole suite (one network test hit 5 s under load).
    testTimeout: 15000,
    globals: true,
    environment: 'node',
    include: ['src/__tests__/**/*.test.ts'],
    coverage: {
      enabled: process.env.COVERAGE === '1',
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/__tests__/**', 'src/db/migrate/**', 'src/scripts/**', 'src/index.ts'],
      reporter: ['text', 'text-summary'],
    },
  },
});
