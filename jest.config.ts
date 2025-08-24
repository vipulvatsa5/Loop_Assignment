import type {Config} from 'jest'
const config: Config = {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.(ts|tsx|js|jsx)$': 'babel-jest' },
  moduleFileExtensions: ['ts','tsx','js','jsx'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: { '^@/(.*)$':'<rootDir>/src/$1' }
}
export default config
