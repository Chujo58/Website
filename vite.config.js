import { execFileSync } from 'node:child_process'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const lastUpdated = execFileSync('git', ['log', '-1', '--format=%cI'], {
  encoding: 'utf8',
}).trim()

// https://vite.dev/config/
export default defineConfig({
  define: {
    'import.meta.env.VITE_SITE_LAST_UPDATED': JSON.stringify(lastUpdated),
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
