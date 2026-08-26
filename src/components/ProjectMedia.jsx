import { useEffect, useRef } from 'react'
import ProjectImage from './ProjectImage'

// A project's featured media. When the project has a video it renders a muted,
// looping clip that shows its poster still until it plays — on hover (grid) or
// autoplaying (detail hero). Falls back to the still image otherwise.
export default function ProjectMedia({
  project,
  ratio = '3 / 4',
  priority = false,
  autoPlay = false,
  className = '',
}) {
  const ref = useRef(null)

  useEffect(() => {
    if (!autoPlay || !project.video) return
    const v = ref.current
    if (!v) return
    v.muted = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }, [autoPlay, project.video])

  if (!project.video) {
    return (
      <ProjectImage
        src={project.featuredImage}
        alt={project.title}
        ratio={ratio}
        priority={priority}
        className={className}
      />
    )
  }

  const play = () => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }
  const stop = () => {
    if (!autoPlay && ref.current) ref.current.pause()
  }

  return (
    <div
      className={`img-frame relative ${className}`}
      style={{ aspectRatio: ratio, backgroundColor: 'var(--color-ink)' }}
      onMouseEnter={autoPlay ? undefined : play}
      onMouseLeave={stop}
    >
      <video
        ref={ref}
        src={project.video}
        poster={project.featuredImage}
        muted
        loop
        playsInline
        preload={priority ? 'auto' : 'metadata'}
        aria-label={project.title}
        className="w-full h-full object-cover"
      />
    </div>
  )
}
