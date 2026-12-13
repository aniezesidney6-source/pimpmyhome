import { getProject, projects } from './projects.js'

const origin = 'https://pimpmyhome-puce.vercel.app'
const pages = {
  '/': ['Pimpmyhome, Interior Design Studio, Lagos', 'Pimpmyhome is a Lagos interior design studio shaping residential, hospitality and commercial spaces. Explore the studio’s work and start a project.'],
  '/work': ['Selected Interior Design Projects · Pimpmyhome', 'Explore residential and hospitality interiors from the Pimpmyhome portfolio.'],
  '/about': ['About the Studio · Pimpmyhome', 'Meet Pimpmyhome, a Lagos interior design studio working across residential, hospitality and commercial spaces.'],
  '/services': ['Interior Design Services in Lagos · Pimpmyhome', 'Explore Pimpmyhome’s interior design, space planning, furniture sourcing, project coordination and styling services.'],
  '/contact': ['Start an Interior Design Project · Pimpmyhome', 'Tell Pimpmyhome about your space and prepare an enquiry for the Lagos studio on WhatsApp.'],
}
const aliases = { '/work/the-gallery-apartment': '/work/maison-verde', '/work/harbour-penthouse': '/work' }

export const publicPaths = [...Object.keys(pages), ...projects.map(({ id }) => `/work/${id}`)]
export const legacyPaths = Object.keys(aliases)

export function getPageMetadata(pathname) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/'
  const path = aliases[cleanPath] ?? cleanPath
  const project = getProject(path.startsWith('/work/') ? path.slice(6) : '')
  const page = Object.hasOwn(pages, path) ? pages[path] : undefined
  const [title, description] = project
    ? [`${project.title} · Pimpmyhome`, project.description]
    : page ?? ['Page not found · Pimpmyhome', 'Find your way back to Pimpmyhome’s portfolio and studio pages.']
  return {
    title,
    description,
    url: `${origin}${path}`,
    image: new URL(project?.shareImage ?? '/og.png', origin).href,
    robots: (project || page) && !Object.hasOwn(aliases, cleanPath) ? 'index,follow' : 'noindex,follow',
  }
}

export function getMetaTags({ title, description, url, image, robots }) {
  return [
    ['name', 'description', description],
    ['name', 'robots', robots],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:image', image],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', image],
  ]
}
