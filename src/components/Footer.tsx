import { Link } from 'react-router-dom'
import { Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-charcoal">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              Mr<span className="text-accent">.</span>Gym
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ash">
              Build Strength. Stay Healthy. Stay Consistent. One of the oldest and most
              trusted gyms in Multan.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/" className="text-ash hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-ash hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="text-ash hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Visit Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ash">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                <span>Akbar Tower, Bosan Road, A Block, Gulgasht Colony, Multan 60000</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-accent" />
                <a href="tel:+923451676420" className="hover:text-white transition-colors">0345 1676420</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-ash">
          © 2026 Mr Gym. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
