import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { studio } from '../data/projects'
import MobileMenu from './MobileMenu'
import Hamburger from './Hamburger'

const links = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [tourInView, setTourInView] = useState(true)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    if (pathname !== '/') return

    const tour = document.getElementById('house-tour')
    if (!tour) return

    const observer = new IntersectionObserver(([entry]) => setTourInView(entry.isIntersecting))
    observer.observe(tour)
    return () => observer.disconnect()
  }, [pathname])

  const onHero = pathname === '/' && tourInView && !open
  const solid = !onHero && (scrolled || open)

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-colors duration-500"
        style={{
          backgroundColor: solid ? 'rgba(245,243,238,0.92)' : 'transparent',
          backdropFilter: solid ? 'blur(8px)' : 'none',
          borderBottom: solid && scrolled ? '1px solid var(--color-line)' : '1px solid transparent',
        }}
        data-cursor=""
      >
        <nav className="u-shell flex items-center justify-between h-[68px] md:h-[76px]">
          <Link
            to="/"
            className={`u-h3 leading-none tracking-tight transition-colors duration-300 ${
              onHero ? 'text-canvas drop-shadow-[0_1px_3px_#000b]' : 'text-ink'
            }`}
            aria-label={`${studio.name}, home`}
          >
            {studio.name}
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-9">
            <ul className={`flex items-center gap-8 ${onHero ? 'drop-shadow-[0_1px_3px_#000b]' : ''}`}>
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `u-meta u-link transition-colors duration-300 ${
                        onHero
                          ? isActive
                            ? 'text-canvas'
                            : 'text-canvas/70 hover:text-canvas'
                          : isActive
                            ? 'text-ink'
                            : 'text-stone hover:text-ink'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className={`inline-flex items-center justify-center u-meta h-[44px] px-5 rounded-[2px] transition-colors duration-300 ${
                onHero
                  ? 'bg-canvas text-ink hover:bg-terracotta hover:text-canvas'
                  : 'bg-ink text-canvas hover:bg-terracotta'
              }`}
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile trigger — editorial hamburger */}
          <div className={`md:hidden ${onHero ? 'drop-shadow-[0_1px_3px_#000b]' : ''}`}>
            <Hamburger
              open={open}
              onClick={() => setOpen((o) => !o)}
              color={onHero ? 'var(--color-canvas)' : 'var(--color-ink)'}
            />
          </div>
        </nav>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={links} />
    </>
  )
}
