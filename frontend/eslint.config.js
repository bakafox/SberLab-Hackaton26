import antfu from '@antfu/eslint-config'

export default antfu(
    {
        ignores: [
            '**/node_modules',
            'package.json',
            'package-lock.json',
            'tsconfig*',
        ],
        type: 'lib',

        stylistic: {
            indent: 4,
            quotes: 'single',
        },

        typescript: true,
        react: true,
    },
    {
        rules: {
            'style/jsx-one-expression-per-line': ['warn', { allow: 'single-line' }],
            'style/max-statements-per-line': ['warn', { max: 3 }],
            'style/jsx-max-props-per-line': ['warn', { maximum: 3 }],
            'antfu/consistent-list-newline': ['warn', { JSXOpeningElement: false }],
            'no-console': ['warn', { allow: ['info', 'warn', 'error'] }],
            'style/member-delimiter-style': ['error', { multiline: { delimiter: 'comma' }, singleline: { delimiter: 'comma' } }],
            'react-hooks/exhaustive-deps': ['off'],
        },
    },
)
