import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  {
    ...pluginReact.configs.flat.recommended,
    settings: {
      react: {
        version: 'detect',
        runtime: 'automatic', // Используем новый JSX transform (React 17+)
      },
    },
    rules: {
      'react/react-in-jsx-scope': 'off', // Отключаем требование импорта React
      'react/jsx-uses-react': 'off', // Отключаем для нового JSX transform
    },
  },
  {
    plugins: {
      'react-hooks': reactHooks as unknown as Plugin,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error', // Проверка правил использования хуков
      'react-hooks/exhaustive-deps': 'warn', // Предупреждение о недостающих зависимостях
    },
  },
])
