import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { Marked } from 'marked'
import type { Plugin } from 'vite'

/**
 * Blog en Markdown. Cada archivo de `content/blog/` es un artículo y su nombre
 * es la dirección: `content/blog/mi-tema.md` → `/blog/mi-tema`.
 *
 * Expone dos módulos virtuales (tipos en `src/blog/virtual.d.ts`):
 * - `virtual:blog/lista`: solo títulos y fechas; es lo que carga la portada.
 * - `virtual:blog/articulos`: con el texto completo; solo lo usa el prerender.
 *
 * En desarrollo también sirve `/blog` y `/blog/<slug>`.
 */
const POSTS_DIR = resolve(import.meta.dirname, '../content/blog')
const MODULES = ['virtual:blog/lista', 'virtual:blog/articulos']
const REQUIRED = ['titulo', 'descripcion', 'fecha', 'categoria']
const WORDS_PER_MINUTE = 200

const escapeAttr = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

const marked = new Marked({
  renderer: {
    link({ href, tokens }) {
      const external = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''
      return `<a href="${escapeAttr(href)}"${external}>${this.parser.parseInline(tokens)}</a>`
    },
    image({ href, text }) {
      return `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" />`
    },
    // La tabla se desplaza sola en celular, sin ensanchar la página
    table(token) {
      const cell = (tag: string, c: (typeof token.header)[number]) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`
      const head = token.header.map((c) => cell('th', c)).join('')
      const body = token.rows.map((r) => `<tr>${r.map((c) => cell('td', c)).join('')}</tr>`).join('')
      return `<div class="post__table" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`
    },
  },
})

function parsePost(file: string) {
  const source = readFileSync(resolve(POSTS_DIR, file), 'utf8').replaceAll('\r\n', '\n')
  const match = /^\uFEFF?---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source)
  if (!match) throw new Error(`content/blog/${file}: falta la ficha entre --- al inicio`)

  const data: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(':')
    if (at > 0) data[line.slice(0, at).trim()] = line.slice(at + 1).trim().replace(/^"(.*)"$/, '$1')
  }
  const missing = REQUIRED.filter((key) => !data[key])
  if (missing.length) throw new Error(`content/blog/${file}: falta ${missing.join(', ')}`)
  for (const key of ['fecha', 'actualizado']) {
    if (data[key] && !/^\d{4}-\d{2}-\d{2}$/.test(data[key])) throw new Error(`content/blog/${file}: ${key} va como 2026-12-29`)
  }

  return {
    slug: file.replace(/\.md$/, ''),
    title: data.titulo,
    description: data.descripcion,
    date: data.fecha,
    updated: data.actualizado || data.fecha,
    category: data.categoria,
    whatsapp: data.whatsapp || '',
    draft: data.borrador === 'si' || data.borrador === 'sí',
    minutes: Math.max(1, Math.round(match[2].split(/\s+/).length / WORDS_PER_MINUTE)),
    // Espacio fijo: "S/ 1,500" nunca se parte en dos líneas
    html: marked.parse(match[2], { async: false }).replace(/S\/ (?=\d)/g, 'S/\u00a0'),
  }
}

export function blog(): Plugin {
  let includeDrafts = false

  const readPosts = () =>
    readdirSync(POSTS_DIR)
      .filter((f) => f.endsWith('.md'))
      .map(parsePost)
      .filter((p) => includeDrafts || !p.draft)
      .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

  return {
    name: 'blog-markdown',
    configResolved(config) {
      includeDrafts = config.command === 'serve'
    },
    resolveId(id) {
      if (MODULES.includes(id)) return `\0${id}`
    },
    load(id) {
      if (id === `\0${MODULES[0]}`) {
        const list = readPosts().map((p) => ({ ...p, html: undefined }))
        return `export const posts = ${JSON.stringify(list)}`
      }
      if (id === `\0${MODULES[1]}`) return `export const articles = ${JSON.stringify(readPosts())}`
    },
    configureServer(server) {
      server.watcher.add(POSTS_DIR)
      server.watcher.on('all', (_event, path) => {
        if (!resolve(path).startsWith(POSTS_DIR)) return
        for (const env of Object.values(server.environments)) {
          for (const id of MODULES) {
            const mod = env.moduleGraph.getModuleById(`\0${id}`)
            if (mod) env.moduleGraph.invalidateModule(mod)
          }
        }
        server.ws.send({ type: 'full-reload' })
      })
      server.middlewares.use((req, res, next) => {
        const path = (req.originalUrl ?? '').split('?')[0].replace(/\/$/, '')
        if (path !== '/blog' && !/^\/blog\/[^/.]+$/.test(path)) return next()
        void (async () => {
          const { pages } = await server.ssrLoadModule('/src/entry-server.ts')
          const page = pages().find((p: { path: string }) => p.path === path)
          if (!page) return next()
          const template = readFileSync(resolve(server.config.root, 'blog.html'), 'utf8')
          const html = await server.transformIndexHtml(path, template)
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(html.replace('<!--head-->', () => page.head).replace('<!--app-->', () => page.html))
        })().catch(next)
      })
    },
  }
}
