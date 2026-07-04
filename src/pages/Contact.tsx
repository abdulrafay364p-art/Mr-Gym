import { useState } from 'react'
import { Phone, MapPin, Navigation, Send, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '../components/Section'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', phone: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const field =
    'w-full rounded-xl border border-white/10 bg-graphite px-4 py-3 text-sm text-white placeholder:text-ash/70 outline-none transition-colors focus:border-accent'

  return (
    <>
      <section className="border-b border-white/5 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading
            eyebrow="Contact"
            title="Come train with us in Multan."
            subtitle="Have a question or want to visit? Reach out by phone or send us a message and we’ll get back to you."
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Info + Map */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/5 bg-charcoal p-7 shadow-lg shadow-black/20">
              <h3 className="font-display text-lg font-bold text-white">Mr Gym</h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
                  <p className="leading-relaxed text-ash">
                    Akbar Tower, Bosan Road,<br />
                    Near Factory Shop,<br />
                    A Block, Gulgasht Colony,<br />
                    Multan 60000, Pakistan
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Navigation size={18} className="mt-0.5 shrink-0 text-accent" />
                  <p className="text-ash">
                    <span className="font-semibold text-white">Plus Code:</span> 6FCF+WP Multan, Pakistan
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-accent" />
                  <p className="text-ash">
                    <span className="font-semibold text-white">Phone:</span> 0345 1676420
                  </p>
                </div>
              </div>

              <a
                href="tel:+923451676420"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
              >
                <Phone size={16} />
                Call 0345 1676420
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/5 shadow-lg shadow-black/20">
              <iframe
                title="Mr Gym location on Google Maps"
                src="https://www.google.com/maps?q=6FCF%2BWP%20Multan%2C%20Pakistan&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-white/5 bg-charcoal p-7 shadow-lg shadow-black/20">
            <h3 className="font-display text-lg font-bold text-white">Send a message</h3>
            <p className="mt-1 text-sm text-ash">We’ll respond as soon as we can.</p>

            {sent && (
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-white">
                <CheckCircle2 size={18} className="text-accent" />
                Thanks! Your message has been noted — we’ll be in touch.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ash">
                  Name
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={field}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ash">
                  Phone
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="03xx xxxxxxx"
                  className={field}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ash">
                  Email <span className="normal-case text-ash/60">(optional)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={field}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ash">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help?"
                  className={`${field} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
