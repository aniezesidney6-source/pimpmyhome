import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ProjectImage from './ProjectImage'

export default function NextProject({ project }) {
  return (
    <section aria-label="Next project" className="u-shell mt-16 md:mt-24">
      <Link to={`/work/${project.id}`} className="group grid gap-6 border-t border-line pt-8 sm:grid-cols-[1fr_16rem] sm:items-center" data-cursor="View">
        <div>
          <p className="u-meta text-stone">Next project</p>
          <h2 className="u-h1 mt-3 group-hover:text-terracotta">{project.title}</h2>
          <ArrowUpRight className="mt-4" size={20} aria-hidden="true" />
        </div>
        <ProjectImage src={project.cover.src} alt={project.cover.alt} ratio="4 / 3" />
      </Link>
    </section>
  )
}
