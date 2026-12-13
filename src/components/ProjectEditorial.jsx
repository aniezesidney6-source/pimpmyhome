import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ProjectImage from './ProjectImage'

export default function ProjectEditorial({ project, index = 0 }) {
  return (
    <article>
      <Link to={`/work/${project.id}`} className="group block" data-cursor="View">
        <ProjectImage
          src={project.cover.src}
          alt={project.cover.alt}
          ratio="5 / 6"
          priority={index === 0}
        />
        <div className="flex items-start justify-between gap-4 pt-5">
          <div>
            <p className="u-meta text-stone">{project.category}</p>
            <h2 className="u-h2 mt-2 group-hover:text-terracotta">{project.title}</h2>
          </div>
          <ArrowUpRight size={19} className="mt-1 shrink-0" aria-hidden="true" />
        </div>
        <p className="u-body text-stone mt-3 max-w-sm">{project.description}</p>
      </Link>
    </article>
  )
}
