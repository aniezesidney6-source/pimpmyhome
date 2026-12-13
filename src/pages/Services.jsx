import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import ServiceList from '../components/ServiceList'
import CTABand from '../components/CTABand'
import Reveal from '../components/Reveal'

const process = [
  { title: 'Enquiry & brief', body: 'We discuss the space, the people who use it, the budget and your timing. You’ll know what information we need to define the scope.' },
  { title: 'Concept', body: 'We present a proposed layout, material direction and visual references so you can respond to the overall design.' },
  { title: 'Design development', body: 'We prepare agreed deliverables such as plans, elevations, finish schedules and furniture specifications.' },
  { title: 'Delivery', body: 'When included in the scope, we coordinate procurement, site work and installation through to styling and handover.' },
]

const questions = [
  { question: 'What kinds of projects do you take on?', answer: 'We work on residential, hospitality and commercial interiors. Tell us what the space is used for and whether you need a full interior scheme or help with a specific part of it.' },
  { question: 'Where do you work?', answer: 'We’re based in Lagos. Include your location when you enquire so we can confirm whether we can take on the project and make any site visits it needs.' },
  { question: 'How long will my project take?', answer: 'Timing depends on the size of the space, approvals, procurement and site work. Share your target start date or opening date so we can discuss a schedule before you commit.' },
  { question: 'Do I need plans before getting in touch?', answer: 'A description and location are enough to start. Photos, plans and measurements help if you already have them. We can discuss any site visit or survey the project needs after the initial enquiry.' },
]

export default function Services() {
  return (
    <>
      <header className="u-shell pt-26 md:pt-32">
        <p className="u-meta text-stone">Services</p>
        <h1 className="u-display max-w-[16ch] mt-4">From first sketch to final object.</h1>
        <p className="u-body-lg max-w-2xl mt-5">
          Interior design, planning and delivery for homes, hospitality and commercial spaces. Our studio is based in Lagos.
        </p>
        <Link to="/contact" className="u-meta u-link inline-block mt-6">Discuss your project</Link>
      </header>

      <section aria-label="Design services" className="u-shell mt-10 md:mt-14">
        <ServiceList />
      </section>

      <section className="u-shell mt-20 md:mt-28">
        <Reveal><h2 className="u-h1">What you’ll receive</h2></Reveal>
        <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-line pt-8 mt-8">
          {process.map(({ title, body }, index) => (
            <li key={title}>
              <span className="u-meta text-stone">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="u-h3 mt-3">{title}</h3>
              <p className="u-body text-stone mt-3">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="u-shell mt-20 md:mt-28 grid gap-6 md:grid-cols-[1fr_1.5fr]">
        <h2 className="u-h1 max-w-[14ch]">Before you begin</h2>
        <div className="border-t border-line">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group border-b border-line">
              <summary className="u-body-lg flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden="true" size={18} className="mt-1 shrink-0 group-open:rotate-45" />
              </summary>
              <p className="u-body text-stone max-w-xl pb-5">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <CTABand className="mt-20 md:mt-28" statement="Tell us about your project." />
    </>
  )
}
