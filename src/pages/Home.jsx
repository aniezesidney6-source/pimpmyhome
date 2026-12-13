import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectEditorial from '../components/ProjectEditorial'
import ProjectImage from '../components/ProjectImage'
import PhilosophyList from '../components/PhilosophyList'
import ServicesHome from '../components/ServicesHome'
import HouseTour from '../components/HouseTour'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'

export default function Home() {
  const featured = projects.slice(0, 3)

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
      <HouseTour />

      {/* ---------------- SELECTED WORK ---------------- */}
      <section id="selected-work" tabIndex={-1} ref={workRef} className="u-shell mt-24 md:mt-40">
        <Reveal className="grid grid-cols-4 md:grid-cols-12 gap-x-6 items-baseline mb-9 md:mb-14">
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

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="u-shell mt-24 md:mt-32 grid gap-8 md:grid-cols-2 md:items-center">
        <ProjectImage src={projects[1].gallery[1].src} alt={projects[1].gallery[1].alt} ratio="4 / 3" hover={false} />
        <div>
          <h2 className="u-h1">A design studio in Lagos.</h2>
          <p className="u-body-lg text-stone mt-5 max-w-md">
            We design residential, hospitality and commercial interiors, from the first layout to the final finishes.
          </p>
          <Link to="/about" className="u-meta u-link inline-block mt-6">Meet the studio</Link>
        </div>
      </section>

      {/* ---------------- CLOSING CTA ---------------- */}
      <CTABand className="mt-24 md:mt-40" />
    </>
  )
}
