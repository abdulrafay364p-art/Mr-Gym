import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Dumbbell,
  Sparkles,
  UserCheck,
  Clock,
  Star,
  ExternalLink,
} from 'lucide-react'
import { SectionHeading, Eyebrow } from '../components/Section'

const reasons = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    text: 'Well-maintained machines and free weights covering every muscle group and training style.',
  },
  {
    icon: Sparkles,
    title: 'Clean Environment',
    text: 'Hygiene-first facility with regularly sanitised equipment and tidy, spacious workout floors.',
  },
  {
    icon: UserCheck,
    title: 'Experienced Trainers',
    text: 'Guidance from seasoned trainers who help you train safely and reach your goals faster.',
  },
  {
    icon: Clock,
    title: 'Flexible Timings',
    text: 'Convenient morning and evening slots designed to fit around your work and lifestyle.',
  },
]

const hours = [
  { day: 'Monday', time: '7:00 AM – 10:00 AM & 5:30 PM – 11:00 PM' },
  { day: 'Tuesday', time: '7:00 AM – 10:00 AM & 5:30 PM – 11:30 PM' },
  { day: 'Wednesday', time: '7:00 AM – 10:00 AM & 5:30 PM – 11:00 PM' },
  { day: 'Thursday', time: '7:00 AM – 10:00 AM & 5:30 PM – 11:00 PM' },
  { day: 'Friday', time: '7:00 AM – 10:00 AM & 5:30 PM – 11:00 PM' },
  { day: 'Saturday', time: '7:00 AM – 10:00 AM & 5:30 PM – 11:00 PM' },
  { day: 'Sunday', time: 'Closed', closed: true },
]

const reviews = [
  {
    name: 'Muhammad Irfan',
    text: 'Good gym in the area... But it need some more improvements. Recommend overall.',
    link: 'https://maps.app.goo.gl/abSiSFTp3mH3eWjk8',
  },
  {
    name: 'Haider Ali',
    text: 'Good place to work out. Plenty of area to roam around freely. Owner Ijaz is a nice person with a positive attitude. Equipment is good, though it looks a little bit old school but works smoothly. I follow basic training routines and this gym works for me.',
    link: 'https://maps.app.goo.gl/tt16Yozo8fFtex3MA',
  },
  {
    name: 'Noor Zaman',
    text: 'Recommended..at cheap price if u afford best gym then go for that.',
    link: 'https://maps.app.goo.gl/uPBHXC8t34DpnkSa6',
  },
  {
    name: 'Hamza Sohail Ansari',
    badge: '6 reviews',
    time: '5 years ago',
    text: 'Mr Gym is one of the oldest gyms in Multan, established in 1993. Pioneer in its machinery and work. Providing the best gym facilities in Multan.',
    link: 'https://maps.app.goo.gl/fNsKXPEQbBi3VFVQ6',
  },
]

function Stars({ size = 14 }: { size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} className="fill-[#f5a623] text-[#f5a623]" />
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/hero-gym.jpg"
            alt="Interior of Mr Gym"
            className="h-full w-full object-cover opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-28 sm:py-36 lg:py-44">
          <div className="max-w-2xl fade-up">
            <Eyebrow>Established 1993 • Multan</Eyebrow>
            <h1 className="mt-6 font-display text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight text-white">
              Welcome to <span className="text-accent">Mr Gym</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl font-normal text-ash">
              Build Strength. Stay Healthy. Stay Consistent.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
              >
                Contact Us
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="About Mr Gym"
            title="A trusted training space, refined over decades."
            subtitle="Mr Gym has been a cornerstone of the Multan fitness community since 1993. We combine reliable, proven equipment with a clean, welcoming environment where members of every level feel at home. Whether you are just starting out or chasing serious progress, our floors give you the room and the tools to train with focus."
          />
          <div className="grid grid-cols-2 gap-4">
            {[
              { k: '30+', v: 'Years of experience' },
              { k: '7 Days', v: 'Weekly access' },
              { k: 'Morning', v: '& Evening slots' },
              { k: 'Multan', v: 'Gulgasht Colony' },
            ].map((s) => (
              <div
                key={s.k}
                className="rounded-2xl border border-white/5 bg-charcoal p-6 shadow-lg shadow-black/20"
              >
                <div className="font-display text-2xl font-bold text-white">{s.k}</div>
                <div className="mt-1 text-sm text-ash">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="border-y border-white/5 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Everything you need to train well."
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="group rounded-2xl border border-white/5 bg-graphite p-7 shadow-lg shadow-black/20 transition-colors hover:border-accent/40"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <r.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening Hours */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
          <SectionHeading
            eyebrow="Opening Hours"
            title="When to find us on the floor."
            subtitle="We keep flexible morning and evening sessions so you can train before or after your day."
          />
          <div className="overflow-hidden rounded-2xl border border-white/5 bg-charcoal shadow-lg shadow-black/20">
            <ul>
              {hours.map((h, i) => (
                <li
                  key={h.day}
                  className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
                    i !== hours.length - 1 ? 'border-b border-white/5' : ''
                  }`}
                >
                  <span className="font-display font-semibold text-white">{h.day}</span>
                  <span
                    className={`text-sm ${
                      h.closed ? 'font-semibold text-accent' : 'text-ash'
                    }`}
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="border-t border-white/5 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <div className="text-center">
            <div className="inline-flex flex-col items-center gap-3 rounded-2xl border border-white/5 bg-graphite px-8 py-6 shadow-lg shadow-black/20">
              <Stars size={22} />
              <div className="font-display text-xl font-bold text-white">
                5.0 <span className="font-normal text-ash">· Google Reviews</span>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="flex flex-col rounded-2xl border border-white/5 bg-graphite p-7 shadow-lg shadow-black/20"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display font-semibold text-white">{r.name}</div>
                      <div className="flex items-center gap-2 text-xs text-ash">
                        {r.badge && <span>{r.badge}</span>}
                        {r.badge && r.time && <span className="opacity-40">•</span>}
                        {r.time && <span>{r.time}</span>}
                      </div>
                    </div>
                  </div>
                  <svg viewBox="0 0 48 48" className="h-6 w-6 shrink-0" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                </div>

                <div className="mt-4">
                  <Stars />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ash">“{r.text}”</p>

                <a
                  href={r.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                >
                  View on Google
                  <ExternalLink size={13} />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="https://www.google.com/search?sca_esv=0f043193d24615f2&sxsrf=APpeQnuyF2wP-Nov5rlEzUIecpkahwrUKw:1783201147520&q=mr+gym+multan&si=APenkKn5T4YN59srr511wD6k6Pufj9DEzRUvB1XJSwUeeT5afqSdLfG3PvZumFIELxl08GSzRBT1z-bf5AqvB7AV4bP7Sk76cGhcB16CeI-T1xnT_o_RFBg2NChO4Pkvf0UpTIdFHKIw&sa=X&sqi=2&ved=2ahUKEwiz4df3_bmVAxV5TaQEHYsOBrEQrrQLegQILhAA&biw=1280&bih=907&dpr=1&zx=1783201177420"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
            >
              Click Here to See All Google Reviews
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-graphite p-10 sm:p-14 text-center shadow-xl shadow-black/30">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Ready to start your journey?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-ash">
              Drop by, say hello, and see the floor for yourself. We would love to help you
              get started.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
