import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Link previews need absolute URLs. On Vercel, use the project's production domain
 * (VERCEL_PROJECT_PRODUCTION_URL); set SITE_URL to override, e.g. for a custom domain.
 */
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

const siteUrlPlugin = (): Plugin => ({
  name: 'lingo-site-url',
  // 'pre' so it runs before Vite parses the HTML (a raw "%SI…" in a URL can't be decoded)
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', siteUrl) },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  resolve: { alias: { '@': '/src' } },
  server: { port: Number(process.env.PORT) || 5173 },
})
