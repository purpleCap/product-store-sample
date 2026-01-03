import type { Config } from 'jest';

const config: Config = {
  rootDir: './',
  testEnvironment: 'jest-fixed-jsdom',
  setupFilesAfterEnv: ['<rootDir>/test/jest.setup.ts'],
  preset: 'ts-jest/presets/default-esm',

  extensionsToTreatAsEsm: ['.ts', '.tsx'],


  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest'
  },

  moduleNameMapper: {
    '\\.(gif|ttf|eot|svg|png)$': '<rootDir>/test/mocks/fileMock.js',
  },
};

export default config;
