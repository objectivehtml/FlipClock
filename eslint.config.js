import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import noOnlyTests from 'eslint-plugin-no-only-tests';
import eslintComments from 'eslint-plugin-eslint-comments';
import globals from 'globals';

export default [
    {
        files: ['**/*.ts', '**/*.tsx'],
        languageOptions: {
            parser: tsParser,
            ecmaVersion: 2021,
            sourceType: 'module',
            parserOptions: {
                project: './tsconfig.json',
                tsconfigRootDir: import.meta.dirname
            },
            globals: {
                ...globals.browser,
                ...globals.node
            }
        },
        plugins: {
            '@typescript-eslint': tsPlugin,
            'no-only-tests': noOnlyTests,
            'eslint-comments': eslintComments
        },
        rules: {
            indent: 'warn',
            'keyword-spacing': 'warn',
            semi: 'warn',
            'prefer-const': 'warn',
            'no-console': 'warn',
            'no-debugger': 'warn',
            'no-only-tests/no-only-tests': 'warn',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_'
                }
            ],
            '@typescript-eslint/no-unnecessary-type-assertion': 'warn',
            '@typescript-eslint/no-unnecessary-condition': 'warn',
            '@typescript-eslint/no-useless-empty-export': 'warn',
            'eslint-comments/no-unused-disable': 'warn'
        }
    },
    {
        ignores: ['node_modules/', 'dist/']
    }
];
