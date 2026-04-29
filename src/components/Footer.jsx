import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'

const quickLinks = [
  { to: '/',           label: 'Home' },
  { to: '/about',      label: 'About' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/why-us',     label: 'Why Choose Us' },
  { to: '/team',       label: 'Doctor' },
  { to: '/contact',    label: 'Contact' },
]

const treatments = [
  'Orthodontic Treatment',
  'Clear Aligners / Invisible Braces',
  'Dental Braces',
  'Dental Implants',
  'Ceramic Veneers / Crowns',
  'Zirconia Crowns',
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* CTA strip */}
      <div className="bg-teal-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-white font-semibold mb-1">Ready for a healthier smile?</h2>
            <p className="text-teal-100 text-sm">Book a consultation at Align32 Family Dental Care Center in Deccan Gymkhana, Pune.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href="tel:+918010497391" className="px-5 py-2.5 rounded-lg bg-white text-teal-800 font-semibold text-sm hover:bg-teal-50 transition-colors">
              Call Now
            </a>
            <a href="https://wa.me/918010497391" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-lg bg-teal-600 border border-teal-400 text-white font-semibold text-sm hover:bg-teal-500 transition-colors">
              WhatsApp
            </a>
            <a href="https://maps.app.goo.gl/JpbnSCiukYYjFvKH7" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-lg border border-teal-300 text-white font-semibold text-sm hover:bg-teal-600 transition-colors">
              Directions
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-sm">A</div>
            <div className="leading-tight">
              <span className="block font-bold text-white text-base">Align32</span>
              <span className="block text-[10px] text-gray-400 font-medium tracking-wide uppercase">Family Dental Care</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">Family Dental Care Center in Pune</p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Treatments */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Treatments</h3>
          <ul className="space-y-2">
            {treatments.map(t => (
              <li key={t}>
                <Link to="/treatments" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h3>
          <ul className="space-y-3">
            <li className="flex gap-2 text-sm text-gray-400 leading-relaxed">
              <MapPin size={15} className="text-teal-500 shrink-0 mt-0.5" />
              <span>Unit No 104B, Princeton Plaza, above Chitale Bandhu, Deccan Gymkhana, Pune, Maharashtra 411004</span>
            </li>
            <li>
              <a href="tel:+918010497391" className="flex items-center gap-2 text-sm text-gray-400 hover:text-teal-400 transition-colors">
                <Phone size={14} className="text-teal-500" />
                +91 80104 97391
              </a>
            </li>
            <li>
              <a href="https://maps.app.goo.gl/JpbnSCiukYYjFvKH7" target="_blank" rel="noopener noreferrer" className="text-sm text-teal-500 hover:text-teal-400 transition-colors">
                View on Google Maps →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-center text-gray-500 text-xs">
          © 2026 Align32 Family Dental Care Center. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
