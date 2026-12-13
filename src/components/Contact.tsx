import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'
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

    console.info('Enquiry form payload ready for backend integration:', payload)

    setStatus('ready')
    setValues(initialState)
    setErrors({})
  }

  const fieldClass =
    'w-full rounded-xl border border-navy/12 bg-cream px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-navy focus:bg-white focus:ring-2 focus:ring-gold/30'
  const labelClass = 'mb-1.5 block text-sm font-medium text-navy'

  return (
    <section id="contact" className="bg-[#f4f7fb] py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's Connect"
          description={`${siteConfig.instituteName} is near Punjab National Bank, Bhandara 441904. Reach out by phone, WhatsApp, or the enquiry form.`}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="light-card rounded-[1.5rem] p-7">
              <h3 className="text-2xl text-navy">{siteConfig.instituteName}</h3>
              <p className="mt-1 text-sm text-royal">{siteConfig.location.display}</p>
              <p className="mt-2 text-sm font-semibold text-navy">{siteConfig.tagline}</p>
              <p className="mt-1 text-sm text-muted">
                Enquire about courses, batch timings, or a free demo class.
              </p>

              <ul className="mt-7 space-y-5 pr-14 text-sm text-ink sm:pr-0">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Address</p>
                    {siteConfig.contact.addressLines.map((line) => (
                      <p key={line} className="text-muted">
                        {line}
                      </p>
                    ))}
                    <a
                      href={siteConfig.contact.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-navy underline-offset-4 hover:underline"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Phone</p>
                    <a className="text-muted hover:text-navy" href={`tel:${siteConfig.contact.phoneHref}`}>
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">WhatsApp</p>
                    <a
                      className="text-muted hover:text-navy"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {siteConfig.contact.whatsappDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Email</p>
                    <a
                      className="break-words text-muted hover:text-navy"
                      href={`mailto:${siteConfig.contact.email}`}
                    >
                      {siteConfig.contact.email.split('@')[0]}@
                      <wbr />
                      {siteConfig.contact.email.split('@')[1]}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-navy">Batch Timings</p>
                    {siteConfig.contact.batches.map((batch) => (
                      <p key={batch.id} className="text-muted">
                        {batch.label}: {batch.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="mt-7">
                <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="outline">
                  Chat on WhatsApp
                </Button>
              </div>
            </div>

            <div className="light-card overflow-hidden rounded-[1.5rem]">
              <iframe
                title="Map showing KSA Classes near Punjab National Bank, Bhandara 441904"
                src={siteConfig.contact.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="border-t border-navy/8 px-4 py-3 text-xs text-muted">
                Near Punjab National Bank, Bhandara 441904.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="light-card rounded-[1.5rem] p-7 sm:p-9"
          >
            <h3 className="text-2xl text-navy">Enquiry Form</h3>
            <p className="mt-2 text-sm text-muted">
              Share your details and course interest. We will follow up with batch and admission
              information.
            </p>

            <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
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
                    {siteConfig.contact.batches.map((batch) => (
                      <option key={batch.id} value={`${batch.label}, ${batch.time}`}>
                        {batch.label}, {batch.time}
                      </option>
                    ))}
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
                  Thank you. Your enquiry details passed validation. Please also contact the
                  institute by phone or WhatsApp so we can confirm your request.
                </div>
              ) : null}

              {status === 'error' ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                  Please correct the highlighted fields and try again.
                </div>
              ) : null}

              <Button type="submit" variant="gold" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
