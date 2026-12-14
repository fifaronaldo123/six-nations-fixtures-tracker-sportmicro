/** @type {import('eslint').Linter.Config} */
module.exports = {
  languageOptions: {
    parser: '@typescript-eslint/parser', // Specifies the ESLint parser
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended', // Uses the recommended rules from the @typescript-eslint/eslint-plugin
    'plugin:react/recommended', // Uses the recommended rules from @eslint-plugin-react
    'plugin:react-hooks/recommended',
  ],
  settings: {
    react: {
      version: 'detect', // Tells ESLint to automatically detect the version of React to use
    },
  },
  rules: {
    // Place to specify ESLint rules.
    // e.g. '@typescript-eslint/explicit-function-return-type': 'off',
    'react/react-in-jsx-scope': 'off', // Not needed in React 17 and above
  },
};