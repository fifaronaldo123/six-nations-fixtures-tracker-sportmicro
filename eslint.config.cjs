/** @type {import('eslint').Linter.FlatConfig} */

const react = require('eslint-plugin-react');

const config = [
  {
    languageOptions: {
      parser: '@typescript-eslint/parser',
      ecmaVersion: 2020,
      sourceType: 'module',
    },
    plugins: {
      react,
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      // your typescript rules
    },
  },
  {
    rules: {
      'react/react-in-jsx-scope': 'off', // Not needed in React 17 and above
    },
  },
];

module.exports = config;