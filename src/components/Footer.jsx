import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { studio } from '../data/projects'
import statueBronze from '../assets/decor/statue-bronze.svg'
import statueZeus from '../assets/decor/statue-zeus.png'
import chairOrange from '../assets/decor/chair-orange.png'
import sofaYellow from '../assets/decor/sofa-yellow.png'
import chairBurgundy from '../assets/decor/chair-burgundy.png'

const objects = [statueZeus, chairOrange, sofaYellow, chairBurgundy, statueBronze]

// Minimal editorial footer (§17).
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer
      className="mt-24 md:mt-40"
      style={{
        backgroundColor: '#14140f',
        color: '#f2efe7',
        // scope the design tokens so every child utility adapts to the dark footer
        '--color-ink': '#f2efe7',
        '--color-stone': '#8f8b81',
        '--color-line': '#2c2b26',
        '--color-canvas': '#14140f',
      }}
    >
      <div className="u-shell py-16 md:py-20">
        {/* Object shelf — the decor pieces, lined up small */}
        <div className="flex items-end justify-between gap-4 md:gap-8 pb-12 md:pb-16 mb-12 md:mb-16 border-b border-line">
          {objects.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-14 sm:h-20 md:h-28 w-auto object-contain select-none pointer-events-none"
            />
          ))}
        </div>

        <div className="grid grid-cols-4 md:grid-cols-12 gap-x-6 gap-y-12">
          {/* Studio */}
          <div className="col-span-4 md:col-span-5">
            <Link to="/" className="u-h3 block leading-none tracking-tight">
              {studio.name}
            </Link>
            <p className="u-caption mt-4 max-w-xs">
              {studio.tagline}. Composing considered, material-led interiors across residential,
              hospitality and commercial work.
            </p>
          </div>

          <div className="col-span-2 md:col-span-2 md:col-start-7">
            <p className="u-meta text-stone mb-5">Menu</p>
            <ul className="space-y-3">
              {[
                ['Work', '/work'],
                ['About', '/about'],
                ['Services', '/services'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="u-body u-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="u-meta text-stone mb-5">Connect</p>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${studio.email}`} className="u-body u-link break-all">
                  {studio.email}
                </a>
              </li>
              <li>
                <a href={`tel:${studio.phoneRaw}`} className="u-body u-link">
                  {studio.phone}
                </a>
              </li>
              <li>
                <a
                  href={studio.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="u-body u-link inline-flex items-center gap-1"
                >
                  Instagram <ArrowUpRight size={15} />
                </a>
              </li>
              <li>
                <a
                  href={studio.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="u-body u-link inline-flex items-center gap-1"
                >
                  TikTok <ArrowUpRight size={15} />
                </a>
              </li>
              <li>
                <a
                  href={studio.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="u-body u-link inline-flex items-center gap-1"
                >
                  WhatsApp <ArrowUpRight size={15} />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-4 md:col-span-2">
            <p className="u-meta text-stone mb-5">Studio</p>
            <p className="u-body">{studio.location}</p>
          </div>
        </div>

        {/* Oversized wordmark — stretches edge to edge; SVG textLength avoids
            descender clipping and lets it fill the full width responsively. */}
        <Link
          to="/"
          aria-label={`${studio.name}, home`}
          className="group block mt-16 md:mt-24 text-ink transition-colors duration-500 hover:text-terracotta"
        >
          <svg
            viewBox="0 0 1000 232"
            width="100%"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={studio.name}
            className="block w-full overflow-visible"
          >
            <text
              x="0"
              y="184"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              fontFamily="'Neue Montreal','Helvetica Neue','Inter',system-ui,Arial,sans-serif"
              fontWeight="500"
              fontSize="205"
            >
              {studio.name}
            </text>
          </svg>
        </Link>

        <div className="mt-14 md:mt-20 pt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="u-meta text-stone">
            © {year} {studio.name}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="u-meta text-stone u-link">
              Privacy
            </a>
            <span className="u-meta text-stone">{studio.location}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
