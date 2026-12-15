import fs from "fs"
import path from "path"
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects'

const SITE = 'https://shreyash-portfolio-v2.vercel.app'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * After the build, write dist/work/<slug>/index.html for every case study, with its own
 * <title>, description, canonical and Open Graph tags. Crawlers and link previews
 * (LinkedIn, WhatsApp) then see the right tags before any JavaScript runs.
 */
function caseStudyPages(): Plugin {
  return {
    name: 'case-study-pages',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist')
      const base = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
      for (const p of projects) {
        const url = `${SITE}/work/${p.slug}`
        const title = `${p.title} case study | Shreyash Satadeve`
        const html = base
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(p.summary)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(p.summary)}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(p.summary)}$2`)
          // the hero frame is only needed on the home page
          .replace(/\s*<link rel="preload" as="image" href="\/frames\/[^>]*>/, '')
        const dir = path.join(dist, 'work', p.slug)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), caseStudyPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
