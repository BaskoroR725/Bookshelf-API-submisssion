const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'no-console': 'off', 
      'semi': ['error', 'always'], 
      'quotes': ['error', 'single'], 
      'indent': ['error', 2], 
    },
  },
  {
    
    ignores: ['node_modules/'],
  },
];