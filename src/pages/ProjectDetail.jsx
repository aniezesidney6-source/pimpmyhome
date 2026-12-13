import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getProject, getNextProject } from '../data/projects'
import ProjectImage from '../components/ProjectImage'
import NextProject from '../components/NextProject'
import CTABand from '../components/CTABand'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { id } = useParams()
  if (id === 'the-gallery-apartment') return <Navigate to="/work/maison-verde" replace />
  if (id === 'harbour-penthouse') return <Navigate to="/work" replace />

  const project = getProject(id)
  if (!project) return <NotFound />
  const next = getNextProject(id)

  return (
    <article>
      <header className="u-shell pt-26 md:pt-32 grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <Link to="/work" className="inline-flex min-h-11 items-center gap-2 u-meta text-stone hover:text-ink">
            <ArrowLeft size={16} aria-hidden="true" /> All Work
          </Link>
          <p className="u-meta text-stone mt-5">{project.category}</p>
          <h1 className="u-display mt-3">{project.title}</h1>
          <p className="u-body-lg max-w-md mt-6">{project.description}</p>
        </div>
        <ProjectImage src={project.cover.src} alt={project.cover.alt} ratio="5 / 6" hover={false} priority />
      </header>

      <section className="u-shell mt-16 md:mt-24 grid gap-5 md:grid-cols-2">
        <h2 className="u-h1">Design focus</h2>
        <p className="u-body-lg max-w-xl">{project.focus}</p>
      </section>

      <section aria-label="Project gallery" className="u-shell mt-12 md:mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {project.gallery.map(({ src, alt }) => (
          <ProjectImage key={src} src={src} alt={alt} ratio="5 / 6" hover={false} />
        ))}
      </section>

      <section className="u-shell mt-16 md:mt-24 grid gap-6 md:grid-cols-2 md:items-start">
        <h2 className="u-h1">Walk through the space</h2>
        <video
          className="block w-full max-w-sm bg-ink"
          src={project.video}
          poster={project.cover.src}
          controls
          playsInline
          preload="none"
          aria-label={`${project.title} walkthrough`}
        />
      </section>

      <CTABand className="mt-16 md:mt-24" statement="Start a project like this one." />
      <NextProject project={next} />
    </article>
  )
}
