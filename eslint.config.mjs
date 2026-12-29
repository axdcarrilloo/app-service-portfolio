// @ts-check
// ESLint flat config — Angular v21 · TypeScript ESLint · Prettier
// Docs: https://angular-eslint.dev/  |  https://typescript-eslint.io/

import tseslint        from 'typescript-eslint';
import angularPlugin   from '@angular-eslint/eslint-plugin';
import templatePlugin  from '@angular-eslint/eslint-plugin-template';
import templateParser  from '@angular-eslint/template-parser';
import prettier        from 'eslint-config-prettier';

export default tseslint.config(

  // ── Archivos a ignorar ───────────────────────────────────────────────────
  {
    ignores: ['dist/**', 'node_modules/**', '.angular/**', 'coverage/**'],
  },

  // ── TypeScript (.ts) ─────────────────────────────────────────────────────
  {
    files: ['**/*.ts'],

    extends: [
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
    ],

    plugins: {
      '@angular-eslint': angularPlugin,
    },

    // Permite lintear templates inline (component({ template: '...' }))
    // Nota: se omite processor ya que todos los componentes usan templateUrl

    rules: {
      // ── Angular ───────────────────────────────────────────────────────
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'app', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'app', style: 'kebab-case' },
      ],
      '@angular-eslint/no-empty-lifecycle-method': 'warn',
      '@angular-eslint/use-lifecycle-interface':   'warn',
      '@angular-eslint/no-output-native':          'error',
      '@angular-eslint/prefer-on-push-component-change-detection': 'warn',

      // ── TypeScript ────────────────────────────────────────────────────
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any':              'warn',
      '@typescript-eslint/no-empty-function':            'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-inferrable-types':          'off',

      // ── General ───────────────────────────────────────────────────────
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },

  // ── HTML Templates (.html) ───────────────────────────────────────────────
  {
    files: ['**/*.html'],

    plugins: {
      '@angular-eslint/template': templatePlugin,
    },

    languageOptions: {
      parser: templateParser,
    },

    rules: {
      // Reglas de accesibilidad WCAG AA
      '@angular-eslint/template/alt-text':              'error',
      '@angular-eslint/template/click-events-have-key-events': 'warn',
      '@angular-eslint/template/interactive-supports-focus':   'warn',
      '@angular-eslint/template/label-has-associated-control': 'warn',
      '@angular-eslint/template/valid-aria':            'error',

      // Reglas generales de templates
      '@angular-eslint/template/no-negated-async':      'warn',
      '@angular-eslint/template/use-track-by-function': 'warn',
    },
  },

  // ── Prettier (debe ir al final para deshabilitar reglas de formato) ───────
  prettier,
);
