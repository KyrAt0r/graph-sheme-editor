import antfu from '@antfu/eslint-config';

export default antfu({
  react: true,
  stylistic: false,

  rules: {
    'ts/consistent-type-definitions': ['error', 'type'],
  },

  typescript: {
    tsconfigPath: 'tsconfig.json',
    project: ['tsconfig.base.json'],
  },

  ignores: [
    'dist',
    'node_modules',

    'package.json',
    'package-lock.json',
    'pnpm-lock.yaml',
    'yarn.lock',

    '*.config.*',
    '*.rc.*',

    '*.md',
    '*.json',
    '*.yaml',
    '*.yml',

    '**/*.css',
    '**/*.scss',
  ],
});
