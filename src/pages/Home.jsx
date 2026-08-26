import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects, studio } from '../data/projects'
import ProjectEditorial from '../components/ProjectEditorial'
import ProjectImage from '../components/ProjectImage'
import PhilosophyList from '../components/PhilosophyList'
import ServicesHome from '../components/ServicesHome'
import HeroVideo from '../components/HeroVideo'
import CountUp from '../components/CountUp'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'

const DESIGNER_IMG =
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80'

export default function Home() {
  const featured = projects.slice(0, 5)

  // Light parallax for the "Selected Work" heading, desktop only, where the
  // heading and "All Projects" link sit in separate columns (on mobile they
  // stack, so a vertical drift would overlap them).
  const workRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: workRef,
    offset: ['start end', 'end start'],
  })
  const headingY = useTransform(scrollYProgress, [0, 1], [36, -36])

  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <>
      {/* ---------------- HERO (full-bleed video) ---------------- */}
      <section className="relative flex min-h-[100svh] overflow-hidden">
        {/* Full-bleed video background */}
        <HeroVideo fill />

        {/* Legibility gradient, light at top, soft dark toward the bottom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20,20,15,0.34) 0%, rgba(20,20,15,0.04) 24%, rgba(20,20,15,0.30) 60%, rgba(20,20,15,0.80) 100%)',
          }}
        />

        {/* Content layered on top */}
        <div className="relative z-10 u-shell flex flex-1 flex-col pt-28 md:pt-36 pb-16 md:pb-20 text-canvas">
          {/* Top meta line */}
          <div className="flex items-center justify-between">
            <span className="u-meta text-canvas/70">{studio.tagline}</span>
            <span className="u-meta text-canvas/70 hidden sm:block">{studio.location}</span>
          </div>

          {/* Headline + subtext + CTAs, anchored to the bottom */}
          <div className="mt-auto">
            <h1 className="u-display text-[clamp(3rem,7vw,5rem)] leading-[1] text-canvas drop-shadow-[0_2px_30px_rgba(0,0,0,0.28)]">
              Interiors composed for{' '}
              <br className="hidden md:block" />
              light, material and time.
            </h1>

            <div className="mt-8 md:mt-12 grid grid-cols-4 md:grid-cols-12 gap-x-6 gap-y-8 items-end">
              <p className="u-body-lg col-span-4 md:col-span-5 text-canvas/85">
                A Lagos interior design studio shaping residential,
                <br className="hidden md:block" /> hospitality and commercial spaces, built to last.
              </p>
              <div className="col-span-4 md:col-span-4 md:col-start-9 flex flex-wrap gap-4 md:justify-end">
                <Link
                  to="/work"
                  className="inline-flex items-center justify-center u-meta border border-canvas/50 text-canvas px-6 h-[52px] rounded-[2px] hover:bg-canvas hover:text-ink transition-colors duration-300"
                >
                  Explore Work
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center u-meta bg-canvas text-ink px-6 h-[52px] rounded-[2px] hover:bg-terracotta hover:text-canvas transition-colors duration-300"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SELECTED WORK ---------------- */}
      <section ref={workRef} className="u-shell mt-24 md:mt-40">
        <Reveal className="grid grid-cols-4 md:grid-cols-12 gap-x-6 items-baseline mb-16 md:mb-24">
          <motion.h2
            style={isDesktop ? { y: headingY } : undefined}
            className="u-h2 col-span-4 md:col-span-6 flex items-baseline gap-4"
          >
            <span className="u-meta text-stone">01</span>
            Selected Work
          </motion.h2>
          <div className="col-span-4 md:col-span-3 md:col-start-10 md:justify-self-end">
            <Link to="/work" className="u-meta u-link">
              All Projects
            </Link>
          </div>
        </Reveal>

        <div className="space-y-28 md:space-y-40">
          {featured.map((p, i) => (
            <ProjectEditorial key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <ServicesHome />

      {/* ---------------- PHILOSOPHY ---------------- */}
      <section className="u-shell mt-24 md:mt-40">
        <Reveal className="grid grid-cols-4 md:grid-cols-12 gap-x-6 mb-16 md:mb-24">
          <span className="u-meta text-stone col-span-4 md:col-span-12 mb-6">
            <span className="text-ink">03</span>&nbsp;&nbsp;&nbsp;Approach
          </span>
          <h2 className="u-h1 col-span-4 md:col-span-9 max-w-[18ch]">
            Four ideas hold every project we make.
          </h2>
        </Reveal>
        <PhilosophyList />
      </section>

      {/* ---------------- ABOUT THE DESIGNER ---------------- */}
      <section className="u-shell mt-24 md:mt-40">
        <Reveal className="u-meta text-stone block mb-10 md:mb-14">
          <span className="text-ink">04</span>&nbsp;&nbsp;&nbsp;The Designer
        </Reveal>
        <div className="grid grid-cols-4 md:grid-cols-12 gap-x-6 gap-y-10 items-start">
          <Reveal className="col-span-4 md:col-span-5">
            <ProjectImage src={DESIGNER_IMG} alt="John Kennedy, founder of Pimpmyhome" ratio="4 / 5" hover={false} parallax parallaxStrength={0.08} />
            <p className="u-caption mt-4">John Kennedy, Founder &amp; Creative Director</p>
          </Reveal>

          <Reveal className="col-span-4 md:col-span-6 md:col-start-7" delay={80}>
            <h2 className="u-h1 max-w-[16ch]">Designing spaces with intention.</h2>
            <p className="u-body-lg text-stone mt-8 max-w-xl">
              John Kennedy founded Pimpmyhome to make interiors that feel considered rather than
              decorated. He works closely with a small number of clients each year, shaping light,
              material and proportion into rooms that are calm, tactile and built to last.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-x-6 mt-12 border-t border-line pt-8">
              {[
                ['15+', 'Years'],
                ['48', 'Projects'],
                ['08', 'Cities'],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="u-h1"><CountUp value={v} /></div>
                  <div className="u-meta text-stone mt-2">{l}</div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link to="/about" className="u-meta u-link">
                More about the designer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CLOSING CTA ---------------- */}
      <CTABand className="mt-24 md:mt-40" />
    </>
  )
}
