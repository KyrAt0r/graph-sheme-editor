module.exports = {
  '*.{js,jsx,ts,tsx}': ['prettier --write', 'eslint --cache --fix'],
  '*.{json,md}': ['prettier --write'],
  '*.{css}': ['stylelint --fix'],
};
