import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Star, Users, Smile, Shield, Zap } from 'lucide-react'

const treatments = [
  {
    title: 'Orthodontic Treatment',
    desc: 'Braces and alignment-focused treatment for improving teeth position and smile correction.',
    icon: '🦷',
  },
  {
    title: 'Clear Aligners / Invisible Braces',
    desc: 'Modern removable aligner options for patients looking for discreet teeth straightening.',
    icon: '✨',
  },
  {
    title: 'Dental Braces',
    desc: 'Conventional and advanced braces options for children, teens, and adults.',
    icon: '😁',
  },
  {
    title: 'Dental Implants',
    desc: 'Replacement options for missing teeth based on clinical examination and treatment planning.',
    icon: '🏥',
  },
  {
    title: 'Ceramic Veneers / Crowns',
    desc: 'Tooth restoration and cosmetic enhancement options for damaged or discolored teeth.',
    icon: '💎',
  },
  {
    title: 'Zirconia Crowns',
    desc: 'Durable and aesthetic crown options for restoring tooth structure and smile appearance.',
    icon: '⭐',
  },
]

const whyUs = [
  { icon: <Users size={20} />, title: 'Family-Friendly Care', desc: 'Comfortable dental care for patients of all ages — children, adults, and seniors.' },
  { icon: <Star size={20} />,  title: 'Modern Orthodontics',  desc: 'Up-to-date orthodontic treatment options tailored to each patient.' },
  { icon: <Smile size={20} />, title: 'Clear Aligners & Braces', desc: 'Discreet aligner systems and conventional braces under one roof.' },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-teal-50 via-white to-white overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full bg-teal-100/40 translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-[200px] h-[200px] rounded-full bg-teal-200/30 translate-y-1/3 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-teal-700 text-xs font-semibold tracking-widest uppercase mb-4 bg-teal-100 px-3 py-1.5 rounded-full animate-fade-up">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 inline-block" />
              Family Dental Care in Pune
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5 animate-fade-up animation-delay-100">
              Advanced Family<br />Dental Care in<br />
              <span className="text-teal-700">Pune</span>
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 max-w-xl animate-fade-up animation-delay-200">
              Align32 Family Dental Care Center provides modern dental care for families, including orthodontic treatment, clear aligners, braces, crowns, dental implants, cosmetic dentistry, and preventive dental care.
            </p>
            <div className="flex flex-wrap gap-3 animate-fade-up animation-delay-300">
              <Link to="/contact" className="px-6 py-3 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 active:scale-95 transition-all shadow-md shadow-teal-200">
                Book Appointment
              </Link>
              <a href="tel:+918010497391" className="px-6 py-3 rounded-xl border-2 border-teal-600 text-teal-700 font-semibold text-sm hover:bg-teal-50 active:scale-95 transition-all">
                Call Now
              </a>
              <a href="https://maps.app.goo.gl/JpbnSCiukYYjFvKH7" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 active:scale-95 transition-all">
                Directions
              </a>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6 animate-fade-up animation-delay-400">
              {['Family Dental Care','Orthodontic Treatment','Clear Aligners & Braces','Advanced Dental Services','Patient-Friendly Care'].map(t => (
                <span key={t} className="text-xs text-gray-500 bg-white border border-gray-200 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
          </div>

          {/* Hours badge */}
          <div className="mt-10 inline-flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-5 py-3 shadow-sm animate-fade-up animation-delay-500">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <div>
              <span className="text-xs font-semibold text-green-700 block">Open Today</span>
              <span className="text-sm text-gray-600 font-medium">9:30 AM – 1 PM · 5 – 8 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3 block">About the clinic</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-snug">
                About Align32 Family Dental Care Center
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Align32 Family Dental Care Center is a modern dental clinic focused on comprehensive dental care for patients of all age groups. The clinic provides preventive, cosmetic, restorative, orthodontic, and implant-related dental treatments in a clean and patient-friendly environment.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-teal-700 font-semibold text-sm hover:gap-3 transition-all group">
                Learn more <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Shield size={20} />, label: 'Modern Protocols' },
                { icon: <Users size={20} />, label: 'All Age Groups' },
                { icon: <Smile size={20} />, label: 'Smile Focused' },
                { icon: <Zap size={20} />,   label: 'Patient Friendly' },
              ].map(({ icon, label }) => (
                <div key={label} className="bg-teal-50 rounded-2xl p-5 flex flex-col gap-2">
                  <span className="text-teal-600">{icon}</span>
                  <span className="font-semibold text-gray-800 text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENTS */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3 block">Our Treatments</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-3">Complete dental care under one roof</h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto">From orthodontics and clear aligners to implants, crowns, and preventive care.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map(({ title, desc, icon }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all group">
                <span className="text-3xl mb-4 block">{icon}</span>
                <h3 className="font-semibold text-gray-900 text-base mb-2 group-hover:text-teal-700 transition-colors">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/treatments" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition-colors shadow-md shadow-teal-100">
              View all treatments <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-12">
            <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3 block">Why choose us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">Trusted family dental care</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {whyUs.map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/50 transition-all">
                <span className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">{icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/why-us" className="inline-flex items-center gap-2 text-teal-700 font-semibold text-sm hover:gap-3 transition-all group">
              See all reasons <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* DOCTOR */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3 block">Meet the doctor</span>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm max-w-xl">
            <div className="w-16 h-16 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-2xl shrink-0">
              PD
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Dr. Pratik Doshi</h3>
              <p className="text-teal-600 text-sm font-medium mb-2">Orthodontist / Dentist</p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Dr. Pratik Doshi leads Align32 Family Dental Care Center with a focus on orthodontic treatment, clear aligners, and comprehensive family dental care.
              </p>
              <Link to="/team" className="inline-flex items-center gap-2 text-teal-700 font-semibold text-sm mt-3 hover:gap-3 transition-all group">
                View profile <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
