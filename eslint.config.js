import eslint from '@eslint/js'
import tseslint from '@typescript-eslint/eslint-plugin'
import parser from '@typescript-eslint/parser'
import hooks from 'eslint-plugin-react-hooks'

export default [
  {
    ignores: [
      'node_modules/**',
      '.gitlab-ci-local/**',
      '.react-router/**',
      'build/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      'app/lib/api/**',
    ],
  },
  eslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser,
      parserOptions: { ecmaFeatures: { jsx: true }, sourceType: 'module' },
      globals: {
        document: 'readonly',
        window: 'readonly',
        process: 'readonly',
        setTimeout: 'readonly',
        structuredClone: 'readonly',
        HTMLFormElement: 'readonly',
        KeyboardEvent: 'readonly',
        URL: 'readonly',
        URLSearchParams: 'readonly',
        sessionStorage: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
      'react-hooks': hooks,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      ...hooks.configs.recommended.rules,
    },
  },
]
