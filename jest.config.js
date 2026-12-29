// @ts-check
import path from 'path';

/*
 * This utility function is useful in combination with jest `transformIgnorePatterns` config
 * to transform specific packages (e.g.ES modules) in a projects node_modules folder.
 *
 * The second negative lookahead matches the listed packages even when they are nested inside
 * another dependency's `node_modules` (e.g. `@grafana/data/node_modules/marked`), which a plain
 * `node_modules/(?!(pkg)/)` pattern would otherwise skip and leave untransformed.
 *
 * @type {(moduleNames: string[]) => string}
 */
const nodeModulesToTransform = (moduleNames) => {
  const names = moduleNames.join('|');
  return `node_modules\/(?!(${names})\/)(?!.*\/node_modules\/(${names})\/)`;
};

const grafanaESModules = [
  '@marcbachmann/cel-js',
  '@wojtekmaj/date-utils',
  'd3',
  'd3-color',
  'd3-force',
  'd3-interpolate',
  'd3-scale-chromatic',
  'get-user-locale',
  'marked',
  'marked-mangle',
  'memoize',
  'mimic-function',
  'ol',
  'react-calendar',
  'react-colorful',
  'uuid',
];

/** @type {import('jest').Config} */
const config = {
  verbose: false,
  transform: {
    '^.+\\.((t|j)sx?|mjs)$': [
      '@swc/jest',
      {
        sourceMaps: 'inline',
        jsc: {
          parser: {
            syntax: 'typescript',
            tsx: true,
            decorators: false,
            dynamicImport: true,
          },
          transform: {
            react: {
              runtime: 'automatic',
            },
          },
        },
      },
    ],
  },
  roots: ['<rootDir>/src'],
  testRegex: '(\\.|/)(test)\\.(jsx?|tsx?)$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  setupFilesAfterEnv: ['<rootDir>/jest-setup.js'],
  moduleNameMapper: {
    '\\.css': '<rootDir>/jest/style.ts',
    'react-inlinesvg': path.resolve(import.meta.dirname, 'jest', 'react-inlinesvg.tsx'),
  },
  testEnvironment: 'jest-environment-jsdom',
  // Jest will throw `Cannot use import statement outside module` if it tries to load an
  // ES module without it being transformed first. ./config/README.md#esm-errors-with-jest
  transformIgnorePatterns: [nodeModulesToTransform(grafanaESModules)],
  watchPathIgnorePatterns: ['<rootDir>/node_modules/'],
};

export default config;
