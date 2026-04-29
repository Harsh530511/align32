import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, MapPin, Phone } from 'lucide-react'

const navLinks = [
  { to: '/',           label: 'Home' },
  { to: '/about',      label: 'About' },
  { to: '/treatments', label: 'Treatments' },
  { to: '/why-us',     label: 'Why Choose Us' },
  { to: '/team',       label: 'Doctor' },
  { to: '/contact',    label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white/95 backdrop-blur-sm'}`}>
      {/* Top utility bar */}
      <div className="bg-teal-700 text-white text-xs hidden md:block">
        <div className="max-w-6xl mx-auto px-4 flex justify-end gap-6 py-1.5">
          <a href="https://maps.app.goo.gl/JpbnSCiukYYjFvKH7" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-teal-200 transition-colors">
            <MapPin size={11} /> Directions
          </a>
          <a href="tel:+918010497391" className="flex items-center gap-1 hover:text-teal-200 transition-colors">
            <Phone size={11} /> Call Now
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
            <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-sm">
              A
            </div>
            <div className="leading-tight">
              <span className="block font-bold text-teal-700 text-base tracking-tight">Align32</span>
              <span className="block text-[10px] text-gray-500 font-medium tracking-wide uppercase">Family Dental Care</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-teal-700 bg-teal-50'
                      : 'text-gray-600 hover:text-teal-700 hover:bg-teal-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-teal-700 hover:bg-teal-50"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'text-teal-700 bg-teal-50' : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <div className="border-t border-gray-100 mt-2 pt-2 flex gap-3">
              <a href="tel:+918010497391" className="flex-1 text-center py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors">
                Call Now
              </a>
              <a href="https://maps.app.goo.gl/JpbnSCiukYYjFvKH7" target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 rounded-lg border border-teal-600 text-teal-700 text-sm font-semibold hover:bg-teal-50 transition-colors">
                Directions
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
