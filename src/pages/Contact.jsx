import { ArrowUpRight } from 'lucide-react'
import { studio } from '../data/projects'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <section className="u-shell pt-26 md:pt-32 grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start">
      <header>
        <p className="u-meta text-stone">Contact</p>
        <h1 className="u-display mt-4 max-w-[12ch]">Start a project.</h1>
        <p className="u-body text-stone mt-5 max-w-md">
          Tell us where the space is, what you’re planning, and when you’d like to begin.
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <a href={studio.whatsapp} className="u-body u-link inline-flex min-h-11 items-center gap-1">
            WhatsApp {studio.whatsappNumber} <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <a href={`tel:${studio.phoneRaw}`} className="u-body u-link inline-flex min-h-11 items-center">
            {studio.phone}
          </a>
          {studio.email && <a href={`mailto:${studio.email}`} className="u-body u-link inline-flex min-h-11 items-center">{studio.email}</a>}
        </div>
        <p className="u-caption mt-2">{studio.location}</p>
      </header>
      <ContactForm />
    </section>
  )
}
