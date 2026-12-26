// Génère un fichier HTML par page (Vite multi-pages). Lancé avant chaque build.
import fs from 'node:fs'
import path from 'node:path'
import { META, htmlFile } from '../src/meta.js'

const SITE = 'https://www.agencenovara.fr'
const pages = Object.entries(META).map(([key, m]) => ({ key, ...m }))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const p of pages) {
  const url = SITE + (p.path === '/' ? '/' : p.path)
  const noindex = p.noindex
  const html = `<!doctype html>
<html lang="fr" class="no-js">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <meta name="author" content="Agence Novara" />
    <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />
${p.file ? '' : `    <link rel="canonical" href="${url}" />\n`}    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="application-name" content="Agence Novara" />
    <meta name="apple-mobile-web-app-title" content="Agence Novara" />
    <meta name="theme-color" content="#060912" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:site_name" content="Agence Novara" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}/og-image.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(p.title)}" />
    <meta name="twitter:description" content="${esc(p.description)}" />
    <meta name="twitter:image" content="${SITE}/og-image.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <!--structured-data-->
  </head>
  <body>
    <div id="root" data-page="${p.key}"><!--app-html--></div>
    <script type="module" src="/src/main.jsx"></script>
    <script defer src="/_vercel/insights/script.js"></script>
  </body>
</html>
`
  const file = htmlFile(p)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
}
console.log(`${pages.length} pages HTML générées`)
