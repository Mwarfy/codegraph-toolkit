// Flat config (ESLint v9+). Lint minimal mais fonctionnel pour les sources TS.
// Le job CI "Test + lint" exécutait `npm run lint` sans config — désormais réel.
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/*.d.ts'],
  },
  ...tseslint.configs.recommended,
  {
    files: ['packages/*/src/**/*.{ts,tsx}'],
    rules: {
      // Garde-fous légers : on signale sans bloquer agressivement pour l'instant.
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-empty': ['warn', { allowEmptyCatch: true }],
    },
  },
)
