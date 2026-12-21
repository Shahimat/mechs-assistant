import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

const noRelativeParentImports = [
  'error',
  {
    patterns: [
      {
        group: ['../*'],
        message:
          'Импорты, поднимающиеся на 1+ уровня вверх, запрещены. Используй alias: @/ → src/, @raw/ → assets/raw/, @img/ → assets/images/. Данные и типы — из пакета @mechs/shared.',
      },
    ],
  },
];

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/coverage/**',
      '**/src-tauri/target/**',
      '**/generated/**',
      // Локальная junction на папку игры (npm run setup:game) — не исходники
      'MechsEarth/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ...react.configs.flat.recommended,
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  react.configs.flat['jsx-runtime'],
  reactHooks.configs.flat['recommended-latest'],
  {
    files: ['**/*.{ts,tsx,js,jsx,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      'react/prop-types': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      'no-restricted-imports': noRelativeParentImports,
    },
  },
  {
    // Запрет `as`-приведений типов в коде приложений. Данные из @mechs/shared
    // уже строго типизированы (`as const satisfies readonly T[]`) — каст
    // `data as Type[]` больше не нужен и считается плохим паттерном. Const-
    // ассершены (`x as const`) и `satisfies` — не type assertions, не задеваются.
    // Scripts исключены (парсят сырой YAML/JSON на входной границе), generated —
    // в общем ignore. `import { X as Y }` — это alias импорта, не каст. Правило
    // прицельно на apps/web/src (потребитель data-слоя); apps/cop живёт на своём
    // стеке с собственными OCR/tauri-границами — под это правило не заводим.
    files: ['apps/web/src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
    },
  },
  {
    // Исключения для `consistent-type-assertions`:
    //   - indexedDBMiddleware.ts — generic-мост Zustand ↔ IndexedDB: приведения
    //     к Partial<T>/SetState<T>/Record<string,unknown> и DOM-границе
    //     IDBOpenDBRequest неустранимы средствами системы типов.
    //   - тест-инфра (setup, mocks, *.test/*.spec) — приведения в тест-даблах
    //     и полифиллах глобалов легитимны на границе jsdom.
    files: [
      'apps/web/src/stores/indexedDBMiddleware.ts',
      'apps/*/src/setupTests.ts',
      'apps/*/src/**/__mocks__/**',
      'apps/*/src/**/*.{test,spec}.{ts,tsx}',
    ],
    rules: {
      '@typescript-eslint/consistent-type-assertions': 'off',
    },
  },
  {
    // Скрипты (корневые data-pipeline и локальный apps/cop/scripts) не имеют
    // alias-инфраструктуры (@/ и т.п.): локальные относительные импорты `../`
    // там штатны. Для apps/cop/src alias'ы есть — запрет `../` действует.
    files: ['scripts/**/*', 'apps/cop/scripts/**/*'],
    rules: {
      'no-restricted-imports': 'off',
    },
  }
);
