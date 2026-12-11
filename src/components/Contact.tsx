import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { getWhatsAppUrl } from '../utils/whatsapp'
import { Button } from './ui/Button'
import { SectionHeading } from './ui/SectionHeading'

type FormState = {
  name: string
  mobile: string
  email: string
  course: string
  timing: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initialState: FormState = {
  name: '',
  mobile: '',
  email: '',
  course: '',
  timing: '',
  message: '',
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter the student name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.'
  }

  const mobileDigits = values.mobile.replace(/\D/g, '')
  if (!values.mobile.trim()) {
    errors.mobile = 'Please enter a mobile number.'
  } else if (mobileDigits.length < 10) {
    errors.mobile = 'Enter a valid mobile number (at least 10 digits).'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter an email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.course) {
    errors.course = 'Please select a course.'
  }

  if (!values.timing) {
    errors.timing = 'Please select a preferred batch timing.'
  }

  if (values.message.trim().length > 500) {
    errors.message = 'Message should be under 500 characters.'
  }

  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'ready' | 'error'>('idle')
  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappMessages.general)

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setStatus('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('error')
      return
    }

    /**
     * Frontend-ready payload for backend / email / CRM integration.
     * This intentionally does NOT claim the enquiry was delivered.
     */
    const payload = {
      ...values,
      submittedAt: new Date().toISOString(),
      source: 'website-enquiry-form',
    }

    // Keep payload available for developers wiring an API endpoint.
    console.info('Enquiry form payload ready for backend integration:', payload)

    setStatus('ready')
    setValues(initialState)
    setErrors({})
  }

  const fieldClass =
    'w-full rounded-xl border border-navy/12 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-royal focus:ring-2 focus:ring-royal/20'
  const labelClass = 'mb-1.5 block text-sm font-medium text-navy'

  return (
    <section id="contact" className="bg-ice py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact Us"
          title="Visit or Enquire at KSA Classes, Bhandara"
          description="KSA Classes is based in Bhandara City, Maharashtra. Reach out by phone, WhatsApp, or the enquiry form — street address and contact numbers can be updated in the site configuration when available."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-navy/8 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-navy">{siteConfig.instituteName}</h3>
              <p className="mt-1 text-sm font-medium text-royal">{siteConfig.location.display}</p>
              <p className="mt-2 text-sm text-muted">{siteConfig.tagline}</p>

              <ul className="mt-6 space-y-4 text-sm text-ink">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Address</p>
                    {siteConfig.contact.addressLines.map((line) => (
                      <p key={line} className="text-muted">
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Phone</p>
                    <a className="text-muted hover:text-royal" href={`tel:${siteConfig.contact.phone}`}>
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">WhatsApp</p>
                    <a
                      className="text-muted hover:text-royal"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Email</p>
                    <a
                      className="text-muted hover:text-royal"
                      href={`mailto:${siteConfig.contact.email}`}
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-sm">
              <iframe
                title="Institute location map placeholder"
                src={siteConfig.contact.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="border-t border-navy/8 px-4 py-3 text-xs text-muted">
                Map centred on Bhandara, Maharashtra — update `mapsEmbedUrl` with your exact campus
                pin in siteConfig when ready.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-2xl border border-navy/8 bg-white p-6 shadow-sm sm:p-8"
          >
            <h3 className="text-xl font-semibold text-navy">Enquiry Form</h3>
            <p className="mt-2 text-sm text-muted">
              Fill in your details and we will get back to you. The form is prepared for backend
              integration and does not send emails by itself yet.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="name" className={labelClass}>
                  Student Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  className={fieldClass}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-sm text-red-600">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="mobile" className={labelClass}>
                    Mobile Number
                  </label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    value={values.mobile}
                    onChange={handleChange}
                    className={fieldClass}
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                  />
                  {errors.mobile ? (
                    <p id="mobile-error" className="mt-1.5 text-sm text-red-600">
                      {errors.mobile}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    className={fieldClass}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email ? (
                    <p id="email-error" className="mt-1.5 text-sm text-red-600">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="course" className={labelClass}>
                    Course Interested In
                  </label>
                  <select
                    id="course"
                    name="course"
                    value={values.course}
                    onChange={handleChange}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.course)}
                    aria-describedby={errors.course ? 'course-error' : undefined}
                  >
                    <option value="">Select a course</option>
                    {siteConfig.courses.map((course) => (
                      <option key={course.id} value={course.title}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                  {errors.course ? (
                    <p id="course-error" className="mt-1.5 text-sm text-red-600">
                      {errors.course}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="timing" className={labelClass}>
                    Preferred Batch Timing
                  </label>
                  <select
                    id="timing"
                    name="timing"
                    value={values.timing}
                    onChange={handleChange}
                    className={fieldClass}
                    aria-invalid={Boolean(errors.timing)}
                    aria-describedby={errors.timing ? 'timing-error' : undefined}
                  >
                    <option value="">Select timing</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                    <option value="Weekend">Weekend</option>
                    <option value="Flexible">Flexible / To be discussed</option>
                  </select>
                  {errors.timing ? (
                    <p id="timing-error" className="mt-1.5 text-sm text-red-600">
                      {errors.timing}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  className={`${fieldClass} resize-y`}
                  placeholder="Share your goals, current level, or preferred start date (optional)"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1.5 text-sm text-red-600">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status === 'ready' ? (
                <div
                  className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                  role="status"
                >
                  Form validated successfully. Enquiry data is ready for backend integration — it has
                  not been emailed or saved to a server yet. See README for connection options.
                </div>
              ) : null}

              {status === 'error' ? (
                <div
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  role="alert"
                >
                  Please correct the highlighted fields and try again.
                </div>
              ) : null}

              <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                Submit Enquiry
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
