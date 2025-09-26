// Customer/.eslintrc.js
const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');

module.exports = defineConfig({
  ...expo,
  ignorePatterns: ['node_modules/*', 'dist/*'], // Ignora carpetas externas y compiladas
  overrides: [
    {
      files: ['**/*.js', '**/*.jsx'], // Todas las JS/JSX
      rules: {
        'react/react-in-jsx-scope': 'off', // No necesario en React 17+
        '@typescript-eslint/no-unused-vars': ['warn'], // Advertencia por variables no usadas
        'no-console': 'warn', // Advertencia por console.log
        'react/prop-types': 'off', // Si usas TypeScript o no quieres prop-types
      },
    },
  ],
});
