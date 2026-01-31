import type { Plugin } from 'postcss'
import { fileURLToPath, URL } from 'node:url'

import react from '@vitejs/plugin-react'
import postcssNormalize from 'postcss-normalize'
import postcssPresetEnv from 'postcss-preset-env'
import { defineConfig } from 'vite'

export default defineConfig({
    css: {
        postcss: {
            plugins: [
                postcssNormalize() as Plugin,
                postcssPresetEnv({ stage: 3 }),
            ],
        },
    },

    plugins: [react()],

    resolve: {
        alias: [
            {
                find: '@',
                replacement: fileURLToPath(new URL('./src', import.meta.url)),
            },
        ],
    },
})
