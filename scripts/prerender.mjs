// Runs after `vite build` + SSR build: injects real HTML + FAQ schema into dist/index.html
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const serverDir = path.resolve('dist-server')
const entry = fs.readdirSync(serverDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'))
const { render } = await import(pathToFileURL(path.join(serverDir, entry)).href)

const { html, faqJsonLd } = render()
const indexPath = path.join(dist, 'index.html')
let page = fs.readFileSync(indexPath, 'utf8')
page = page
  .replace('<!--app-html-->', html)
  .replace('<!--faq-jsonld-->', `<script type="application/ld+json">${faqJsonLd}</script>`)
fs.writeFileSync(indexPath, page)
fs.rmSync(serverDir, { recursive: true, force: true })
console.log(`Prerendered index.html (${(html.length / 1024).toFixed(0)} KB of HTML)`)
