import { studio } from '../data/projects'

const fieldClass = 'mt-2 w-full rounded-sm border border-line bg-paper/70 px-3 py-3 text-ink placeholder:text-stone'

function Field({ label, name, ...props }) {
  return (
    <label className="block">
      <span className="u-meta">{label}</span>
      <input name={name} className={fieldClass} {...props} />
    </label>
  )
}

export default function ContactForm() {
  function prepareEnquiry(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const timeline = fields.get('timeline').trim()
    const content = [
      'Hello Pimpmyhome, I’d like to start a project.',
      '',
      `Name: ${fields.get('name').trim()}`,
      `Location: ${fields.get('location').trim()}`,
      `Project type: ${fields.get('type')}`,
      ...(timeline ? [`Timeline: ${timeline}`] : []),
      '',
      fields.get('brief').trim(),
    ].join('\n')
    const draft = event.nativeEvent.submitter?.value === 'email' && studio.email
      ? `mailto:${studio.email}?subject=${encodeURIComponent('New project enquiry')}&body=${encodeURIComponent(content)}`
      : `${studio.whatsapp}?text=${encodeURIComponent(content)}`
    window.location.assign(draft)
  }

  return (
    <form onSubmit={prepareEnquiry} className="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-describedby="enquiry-instructions">
      <Field label="Name" name="name" required maxLength={80} autoComplete="name" />
      <Field label="Project location" name="location" required maxLength={80} autoComplete="address-level2" placeholder="Neighbourhood or city" />
      <label className="block">
        <span className="u-meta">Project type</span>
        <select name="type" defaultValue="" required className={fieldClass}>
          <option value="" disabled>Choose a project type</option>
          <option>Residential</option>
          <option>Hospitality</option>
          <option>Commercial</option>
          <option>Other</option>
        </select>
      </label>
      <Field label="Preferred timeline (optional)" name="timeline" maxLength={80} placeholder="For example, looking to start in June" />

      <label className="block sm:col-span-2">
        <span className="u-meta">Tell us about your space</span>
        <textarea
          name="brief"
          rows={4}
          maxLength={650}
          required
          placeholder="What would you like designed, and what do you already know about the space?"
          className={fieldClass}
        />
      </label>

      <div className="sm:col-span-2">
        <div className="flex flex-wrap gap-3">
          <button type="submit" value="whatsapp" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-ink px-5 u-meta text-canvas hover:bg-terracotta">
            Continue in WhatsApp
          </button>
          {studio.email && (
            <button type="submit" value="email" className="inline-flex min-h-12 items-center justify-center rounded-sm border border-ink px-5 u-meta">
              Open email draft
            </button>
          )}
        </div>
        <p id="enquiry-instructions" className="u-caption mt-3">
          Review and send your prepared message in {studio.email ? 'WhatsApp or your email app' : 'WhatsApp'}.
        </p>
      </div>
    </form>
  )
}
