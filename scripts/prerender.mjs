// Último paso de `npm run build`: convierte la web en HTML ya escrito, para que
// Google y las vistas previas de WhatsApp lean el texto sin ejecutar JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const serverDir = resolve(root, 'node_modules/.prerender')
const { pages, home, notFound, sitemap, rss } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href)

/** Reemplaza una marca y falla si no está: mejor sin publicar que publicado vacío. */
function fill(html, mark, value) {
  if (!html.includes(mark)) throw new Error(`Falta la marca ${mark} en la plantilla`)
  return html.replace(mark, () => value)
}

async function save(path, content) {
  const file = resolve(dist, path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

const indexHtml = await readFile(resolve(dist, 'index.html'), 'utf8')
await save('index.html', fill(indexHtml, '<!--app-->', home()))

// El blog solo necesita los estilos: fuera los <script> que añade Vite
const template = (await readFile(resolve(dist, 'blog.html'), 'utf8'))
  .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
  .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
if (!template.includes('rel="stylesheet"')) throw new Error('La plantilla del blog se quedó sin estilos')
const render = (page) => fill(fill(template, '<!--head-->', page.head), '<!--app-->', page.html)

const all = pages()
await Promise.all(all.map((page) => save(`${page.path.slice(1)}/index.html`, render(page))))
await save('404.html', render(notFound()))
await save('sitemap.xml', sitemap())
await save('rss.xml', rss())
await rm(resolve(dist, 'blog.html'))
await rm(serverDir, { recursive: true, force: true })

console.log(`Prerender: portada, ${all.length - 1} artículos, sitemap.xml y rss.xml`)
