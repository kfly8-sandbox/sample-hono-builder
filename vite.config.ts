import { defineConfig } from 'vite'
//import { cloudflare } from '@cloudflare/vite-plugin'
//import ssrPlugin from 'vite-ssr-components/plugin'
import devServer from '@hono/vite-dev-server'

export default defineConfig({
  //plugins: [cloudflare(), ssrPlugin()]
  plugins: [
    devServer({
      entry: 'src/index.tsx'
    })
  ]
})
