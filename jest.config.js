const nextJest = require("next/jest");
const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testEnvironment: "jest-environment-jsdom",
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" },
  testPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/.next/", "<rootDir>/e2e/"],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/*.module.css.d.ts",
    "!src/app/layout.tsx",
    "!src/app/error.tsx",
    "!src/app/**/error.tsx",
  ],
  coverageReporters: ["text", "lcov", "json-summary"],
  coverageThreshold: {
    global: {
      lines: 70,
      functions: 70,
      branches: 70,
      statements: 70,
    },
  },
  // Integration tests opt into the Node environment with a file pragma.
  testEnvironmentOptions: {},
  // Stryker's Jest runner executes tests from a sandboxed temp directory.
  // Resolve modules relative to this project root and keep the same ignore
  // patterns so mutation runs behave identically to regular test runs.
  roots: ["<rootDir>/src"],
  modulePaths: ["<rootDir>/node_modules"],
  // Disable coverage collection during mutation runs (Stryker sets
  // STRYKER_MUTATOR=1) to avoid threshold failures on mutated code.
  ...(process.env.STRYKER_MUTATOR === "1"
    ? {
        collectCoverage: false,
        coverageThreshold: undefined,
      }
    : {}),
};

module.exports = createJestConfig(config);