import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import emailjs from '@emailjs/browser'

const SUBMISSION_STORAGE_KEY = 'mmics_contact_submissions'
const COOLDOWN_MS = 60 * 1000
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const MAX_SUBMISSIONS_PER_HOUR = 3
const MIN_FILL_TIME_MS = 3000
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_REGEX = /(?:https?:\/\/|www\.)\S+/gi

function getRecentSubmissions(now: number): number[] {
  try {
    const raw = localStorage.getItem(SUBMISSION_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (ts): ts is number => typeof ts === 'number' && Number.isFinite(ts) && now - ts < RATE_LIMIT_WINDOW_MS
    )
  } catch {
    return []
  }
}

function saveRecentSubmissions(timestamps: number[]) {
  try {
    localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(timestamps))
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [honeypot, setHoneypot] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const formMountedAt = useRef<number>(Date.now())
  const resetTimerRef = useRef<number | null>(null)

  // Your exact EmailJS credentials
  const SERVICE_ID = 'service_9d9t7qc'
  const TEMPLATE_ID = 'template_jrt8lnh'
  const PUBLIC_KEY = 'cXJE1bzYOTmMWvASu'

  useEffect(() => {
    // Initialize EmailJS securely on component load
    emailjs.init(PUBLIC_KEY)
    formMountedAt.current = Date.now()
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [PUBLIC_KEY])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    setErrorMessage('')

    // Layer 1: Hidden honeypot trap — silently drop bot submissions
    if (honeypot.trim() !== '') {
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      setHoneypot('')
      resetTimerRef.current = window.setTimeout(() => {
        setSubmitted(false)
        formMountedAt.current = Date.now()
      }, 3000)
      return
    }

    const now = Date.now()

    // Layer 2: Human minimum fill-time check (3 seconds)
    if (now - formMountedAt.current < MIN_FILL_TIME_MS) {
      setErrorMessage('Please take a moment to review your message before submitting.')
      return
    }

    // Layer 3: Rate limiting (60s cooldown & max 3 messages per 60 minutes)
    const recentSubmissions = getRecentSubmissions(now)
    if (recentSubmissions.length >= MAX_SUBMISSIONS_PER_HOUR) {
      setErrorMessage(
        'You have reached the limit of 3 messages per hour. Please call us directly on +254 741 869 181 or +254 777 869 181.'
      )
      return
    }

    const lastSubmission = recentSubmissions[recentSubmissions.length - 1]
    if (lastSubmission !== undefined && now - lastSubmission < COOLDOWN_MS) {
      const secondsRemaining = Math.ceil((COOLDOWN_MS - (now - lastSubmission)) / 1000)
      setErrorMessage(
        `Message sent. Please wait ${secondsRemaining} seconds before sending another message.`
      )
      return
    }

    // Layer 4: Input & spam-link validation
    const trimmedName = form.name.trim()
    const trimmedEmail = form.email.trim()
    const trimmedPhone = form.phone.trim()
    const trimmedSubject = form.subject.trim()
    const trimmedMessage = form.message.trim()

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setErrorMessage('Please enter your full name (2 to 80 characters).')
      return
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.')
      return
    }

    if (!trimmedSubject) {
      setErrorMessage('Please select a subject.')
      return
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 1500) {
      setErrorMessage('Please enter a message between 10 and 1500 characters.')
      return
    }

    const urlMatches = trimmedMessage.match(URL_REGEX) ?? []
    if (urlMatches.length >= 2) {
      setErrorMessage('Please remove website links from your message before sending.')
      return
    }

    setIsSubmitting(true)

    try {
      const templateParams = {
        from_name: trimmedName,
        from_email: trimmedEmail,
        phone: trimmedPhone,
        subject: trimmedSubject,
        message: trimmedMessage,
      }

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)

      const updatedSubmissions = [...recentSubmissions, Date.now()]
      saveRecentSubmissions(updatedSubmissions)

      // Trigger success state, empty form, and restore form after 3 seconds (60s cooldown remains enforced)
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })

      resetTimerRef.current = window.setTimeout(() => {
        setSubmitted(false)
        setIsSubmitting(false)
        formMountedAt.current = Date.now()
      }, 3000)

    } catch (error: unknown) {
      console.error('EmailJS Error Details:', error)
      const emailJsError = error as { text?: string } | null
      // Show the exact error text from EmailJS if available to make debugging easy
      setErrorMessage(emailJsError?.text || 'Failed to send message. Please check your network or ad-blocker.')
      setIsSubmitting(false)
    }
  }

  return (
    <>
    <Helmet>
  <title>Contact Us | Mount Moriah International Christian School</title>

  <meta
    name="description"
    content="Contact Mount Moriah International Christian School in Fedha Estate, Nairobi. Reach us for admissions, school tours, curriculum information and general enquiries."
  />
</Helmet>
      <div
  className="relative h-64 bg-primary-500 flex items-center justify-center text-center"
  style={{
  backgroundImage: "url('/images/contact/contact.jpeg')",
  backgroundSize: 'cover',
  backgroundPosition: 'top center',
}}
>
        <div className="absolute inset-0 bg-primary-900/70" />
        <div className="relative z-10">
          <h1 className="font-heading text-4xl font-bold text-white mb-2">Contact Us</h1>
          <p className="text-primary-200">Home › Contact</p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="w-full max-w-none px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Info */}
          <div>
            <p className="text-secondary-500 font-semibold text-sm tracking-widest uppercase mb-2">Get In Touch</p>
            <h2 className="font-heading text-3xl font-bold text-primary-500 mb-5">We'd Love to Hear From You</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you have questions about admissions, fees, our curriculum, or just want to schedule a school tour — our team is ready to help you.
            </p>

            <div className="space-y-5 mb-8">
              {[
  {
    icon: <Phone size={18} />,
    label: 'Phone',
    lines: [
      '+254 741 869 181',
      '+254 777 869 181',
      '+254 705 473 250',
    ],
  },
  {
    icon: <Mail size={18} />,
    label: 'Email',
    lines: [
      'mountmoriahschool2016@gmail.com',
      'mtmoriahchristianschool@gmail.com',
    ],
  },
  {
    icon: <MapPin size={18} />,
    label: 'Address',
    lines: [
      'Fedha Estate Phase III',
      'Church Road, Near CLG Church',
      'Nairobi, Kenya',
      'P.O. Box 69482-00400',
    ],
  },
  {
    icon: <Clock size={18} />,
    label: 'Office Hours',
    lines: [
      'Mon – Fri: 7:00 AM – 4:00 PM',
      'Sat: 8:00 AM – 12:00 PM',
    ],
  },
].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-primary-500 text-sm mb-0.5">{item.label}</div>
                    {item.lines.map((l) => <div key={l} className="text-gray-600 text-sm">{l}</div>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              {(
                [
                  {
                    icon: <Facebook size={18} />,
                    href: 'https://www.facebook.com/profile.php?id=61552753215844',
                  },
                  {
                    icon: <Instagram size={18} />,
                    href: 'https://instagram.com',
                  },
                  {
                    icon: (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
                      </svg>
                    ),
                    href: 'https://www.tiktok.com/@mountmoriahschool?is_from_webapp=1&sender_device=pc',
                    rel: 'noopener noreferrer',
                    ariaLabel: 'TikTok',
                  },
                ] as { icon: JSX.Element; href: string; rel?: string; ariaLabel?: string }[]
              ).map(({ icon, href, rel, ariaLabel }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel={rel ?? 'noreferrer'}
                  aria-label={ariaLabel}
                  className="w-10 h-10 rounded-full bg-primary-500 hover:bg-secondary-500 text-white flex items-center justify-center transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 animate-fade-in">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-heading text-2xl font-bold text-primary-500 mb-2">Message Sent!</h3>
                <p className="text-gray-600">Thank you for reaching out. Our team will get back to you within 2 business days.</p>
                <p className="text-xs text-gray-500 mt-3">Please wait 60 seconds before sending another message.</p>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-xl font-bold text-primary-500 mb-6">Send Us a Message</h3>
                {errorMessage && (
                  <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg">
                    {errorMessage}
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4 relative">
                  {/* Hidden honeypot field for bots */}
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only !m-0"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 !mt-0">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                      <input required minLength={2} maxLength={80} value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                        placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                        placeholder="your@email.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                      placeholder="+254 700 000 000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                    <select required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 bg-white">
                      <option value="">Select a subject</option>
                      <option>Admission Enquiry</option>
                      <option>Fee Structure</option>
                      <option>School Tour Request</option>
                      <option>General Enquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                    <textarea required minLength={10} maxLength={1500} rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none"
                      placeholder="How can we help you?" />
                  </div>
                  <button type="submit" disabled={isSubmitting}
                    className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div className="h-80 bg-primary-100 flex items-center justify-center">
        <div className="text-center text-primary-400">
          <MapPin size={40} className="mx-auto mb-2" />
          <p className="font-medium">
  Fedha Estate Phase III, Church Road,
  Near CLG Church, Nairobi, Kenya
</p>
          <a href="https://maps.app.goo.gl/MhCc7ctPeCQfeYyH8" target="_blank" rel="noreferrer"
            className="text-sm text-primary-500 hover:underline mt-1 inline-block">Open in Google Maps →</a>
        </div>
      </div>
    </>
  )
}