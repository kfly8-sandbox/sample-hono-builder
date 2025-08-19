import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'
import { createHotUpdateHandler } from './vite-utils'

export default defineConfig({
  plugins: [
    devServer({
      entry: 'src/index.tsx',
      handleHotUpdate: createHotUpdateHandler(['src/builder.tsx'])
    })
  ]
})

