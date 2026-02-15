// import { createDefaultPreset } from "ts-jest";

// const tsJestTransformCfg = createDefaultPreset().transform;

// /** @type {import("jest").Config} **/
// export default {
//   preset: 'ts-jest',
//   testEnvironment: "node",
//   transform: {
//     ...tsJestTransformCfg,
//   },
// };

import { createDefaultEsmPreset } from 'ts-jest';

/** @type {import('ts-jest').JestConfigWithTsJest} */
const defaultEsmPreset = createDefaultEsmPreset();

export default {
  ...defaultEsmPreset,
  testEnvironment: 'node',
  // Tells Jest to treat .ts files as ESM
  extensionsToTreatAsEsm: ['.ts'], 
  moduleNameMapper: {
    // Required if you use .js extensions in your TS imports
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};
