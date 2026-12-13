import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getMetaTags, getPageMetadata, legacyPaths, publicPaths } from '../src/data/pageMetadata.js'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const template = await readFile(join(dist, 'index.html'), 'utf8')
const escapes = { '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }
const escape = (value) => value.replace(/[&"<>]/g, (character) => escapes[character])

for (const path of [...publicPaths, ...legacyPaths]) {
  const metadata = getPageMetadata(path)
  const destination = join(dist, path === '/' ? 'index.html' : `${path}.html`)
  await access(join(dist, new URL(metadata.image).pathname))

  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(metadata.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${escape(metadata.url)}"`)
  for (const [attribute, key, value] of getMetaTags(metadata)) {
    html = html.replace(new RegExp(`<meta ${attribute}="${key}" content="[^"]*"`), `<meta ${attribute}="${key}" content="${escape(value)}"`)
  }

  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, html)
}

const locations = publicPaths.map((path) => `  <url><loc>${escape(getPageMetadata(path).url)}</loc></url>`)
await writeFile(join(dist, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations,
  '</urlset>',
  '',
].join('\n'))
