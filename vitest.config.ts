import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  resolve: {
    alias: {
      '@deepseek-ai/dsh-client-ui-primitives/client': fileURLToPath(new URL(
        './node_modules/@deepseek-ai/dsh-client-ui-primitives/src/client/index.ts', import.meta.url,
      )),
    },
  },
  test: {
    include: ['test/**/*.spec.ts', 'test/**/*.spec.tsx'],
    server: {
      deps: {
        inline: ['@deepseek-ai/dsh-client-ui-primitives', '@deepseek-ai/dsh-client-ui-primitives/client'],
      },
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts'],
      thresholds: {
        statements: 70,
        branches: 60,
        functions: 75,
        lines: 70,
      },
    },
  },
})
