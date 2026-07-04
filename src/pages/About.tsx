import { useState } from 'react'
import {
  HeartPulse,
  Dumbbell,
  Zap,
  Users,
  Sparkles,
  Target,
  Plus,
  Minus,
} from 'lucide-react'
import { SectionHeading } from '../components/Section'

const facilities = [
  { icon: HeartPulse, title: 'Cardio Area', text: 'Treadmills and cardio machines to build endurance and stay heart-healthy.' },
  { icon: Dumbbell, title: 'Weight Training', text: 'A full range of free weights and benches for every level of lifter.' },
  { icon: Zap, title: 'Strength Equipment', text: 'Reliable strength machines targeting every major muscle group.' },
  { icon: Users, title: 'Friendly Environment', text: 'A welcoming space where beginners and regulars train side by side.' },
  { icon: Sparkles, title: 'Hygiene & Cleanliness', text: 'Regularly sanitised equipment and tidy floors, every single day.' },
  { icon: Target, title: 'Goal-Focused Training', text: 'Guidance to help you set targets and stay consistent toward them.' },
]

const faqs = [
  {
    q: 'Do I need to book in advance to visit?',
    a: 'No booking is required. You can simply visit during our opening hours and our team will guide you through the facility.',
  },
  {
    q: 'What are your timings?',
    a: 'We are open Monday to Saturday with morning sessions from 7:00 AM to 10:00 AM and evening sessions from 5:30 PM onward. We are closed on Sundays.',
  },
  {
    q: 'Is the equipment suitable for beginners?',
    a: 'Absolutely. We have equipment and space suited to every level, and experienced trainers on hand to help you train safely.',
  },
  {
    q: 'Where is Mr Gym located?',
    a: 'We are at Akbar Tower, Bosan Road, near Factory Shop, A Block, Gulgasht Colony, Multan. You can find directions on our Contact page.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-2xl border border-white/5 bg-charcoal shadow-lg shadow-black/20">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display font-semibold text-white">{q}</span>
        <span className="shrink-0 text-accent">{open ? <Minus size={18} /> : <Plus size={18} />}</span>
      </button>
      {open && <p className="px-6 pb-5 -mt-1 text-sm leading-relaxed text-ash">{a}</p>}
    </div>
  )
}

export default function About() {
  return (
    <>
      <section className="border-b border-white/5 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading
            eyebrow="About"
            title="Multan’s trusted gym since 1993."
            subtitle="Mr Gym is one of the oldest and most established gyms in Multan. For over three decades we have focused on doing the fundamentals well — dependable equipment, a clean space, and a genuinely welcoming atmosphere — so that every member can train with confidence."
          />
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Our Mission"
              title="Helping our community stay strong and consistent."
            />
            <p className="mt-6 text-base leading-relaxed text-ash">
              Our mission is simple: make quality fitness accessible and sustainable for
              everyone in Multan. We believe progress comes from consistency, not complexity.
              That is why we keep our facility straightforward, well-maintained, and friendly —
              a place you actually want to return to, day after day.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ash">
              Whether your goal is to build strength, improve your health, or simply build a
              lasting habit, Mr Gym gives you the space and support to get there.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { k: 'Strength', v: 'Train with intent' },
              { k: 'Health', v: 'Feel your best' },
              { k: 'Consistency', v: 'Build the habit' },
              { k: 'Community', v: 'Train together' },
            ].map((c) => (
              <div
                key={c.k}
                className="rounded-2xl border border-white/5 bg-graphite p-6 shadow-lg shadow-black/20"
              >
                <div className="font-display text-lg font-bold text-accent">{c.k}</div>
                <div className="mt-1 text-sm text-ash">{c.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="border-y border-white/5 bg-charcoal">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading eyebrow="Facilities" title="What you’ll find inside." align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-white/5 bg-graphite p-7 shadow-lg shadow-black/20 transition-colors hover:border-accent/40"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <f.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-20 sm:py-24">
        <SectionHeading eyebrow="FAQ" title="Common questions." align="center" />
        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>
    </>
  )
}
