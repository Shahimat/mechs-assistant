export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts?(x)', '**/?(*.)+(spec|test).ts?(x)'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@mechs/shared$': '<rootDir>/../../packages/shared/src/index.ts',
    '^@tauri-apps/api/core$': '<rootDir>/src/__mocks__/tauriCore.cjs',
    '^@tauri-apps/plugin-store$': '<rootDir>/src/__mocks__/tauriStore.cjs',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(webp|png|jpe?g|gif|svg)$': '<rootDir>/src/__mocks__/fileMock.cjs',
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { jsx: 'react-jsx' } }],
    // YAML в rspack — asset/source (сырой текст). В Jest тот же контракт:
    // трансформер отдаёт содержимое файла как строку default-экспортом.
    '\\.ya?ml$': '<rootDir>/yamlTransform.cjs',
  },
  // Покрытие гейтим на ядре автоматизации (чистая логика). Tauri/DOM-glue
  // (AutomationView, SectorEditor) исключён — тесты не про моки платформы.
  collectCoverageFrom: [
    'src/automation/**/*.{ts,tsx}',
    'src/features/automation/dragMath.ts',
    'src/features/automation/registry.tsx',
    'src/features/automation/BduiRenderer.tsx',
    'src/features/automation/EventLog.tsx',
    'src/features/automation/FlowRunner.tsx',
    'src/features/automation/ConfigEditor.tsx',
    '!src/**/*.d.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 85,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
};
