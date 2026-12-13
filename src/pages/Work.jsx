import { useSearchParams } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectEditorial from '../components/ProjectEditorial'
import CTABand from '../components/CTABand'

const categories = ['All', ...new Set(projects.map((project) => project.category))]

export default function Work() {
  const [params, setParams] = useSearchParams()
  const filter = categories.find((category) => category.toLowerCase() === params.get('category')) ?? 'All'
  const shown = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return (
    <>
      <header className="u-shell pt-26 md:pt-32">
        <h1 className="u-display">Selected work.</h1>
        <div className="mt-7 md:mt-9 border-y border-line flex flex-wrap items-center gap-x-5 md:gap-x-8">
          <div className="flex flex-wrap gap-x-5 md:gap-x-8" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setParams(category === 'All' ? {} : { category: category.toLowerCase() })}
                className={`u-meta min-h-11 underline-offset-4 ${filter === category ? 'text-ink underline' : 'text-stone hover:text-ink'}`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="u-meta text-stone ml-auto" role="status">
            {shown.length} {shown.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
      </header>

      <section aria-label="Projects" className="u-shell mt-7 md:mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, index) => <ProjectEditorial key={project.id} project={project} index={index} />)}
      </section>

      <CTABand className="mt-24 md:mt-32" statement="Have a space in mind?" />
    </>
  )
}
