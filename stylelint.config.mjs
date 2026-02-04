/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard', 'stylelint-config-css-modules'],

  rules: {
    /* ===== CSS Modules ===== */
    'selector-class-pattern': null,

    /* ===== Modern CSS ===== */
    'custom-property-pattern': null,
    'color-function-notation': 'modern',
    'alpha-value-notation': 'number',

    /* ===== Project preferences ===== */
    'declaration-empty-line-before': null,
    'no-descending-specificity': null,
  },

  ignoreFiles: [
    '**/node_modules/**',
    '**/dist/**',

    // infra / docs
    'package.json',
    '*.md',
    '*.json',
    '*.yaml',
    '*.yml',
  ],
};
