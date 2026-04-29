import { Users, Star, Smile, Shield, Leaf, MapPin, Heart } from 'lucide-react'

const reasons = [
  { icon: <Users size={22} />,  title: 'Family-Friendly Care',         desc: 'Comfortable dental care for patients of all ages — children, adults, and seniors.' },
  { icon: <Star size={22} />,   title: 'Modern Orthodontics',           desc: 'Up-to-date orthodontic treatment options tailored to each patient.' },
  { icon: <Smile size={22} />,  title: 'Clear Aligners & Braces',       desc: 'Discreet aligner systems and conventional braces under one roof.' },
  { icon: <Shield size={22} />, title: 'Comprehensive Services',        desc: 'Preventive, cosmetic, restorative, orthodontic and implant care in one clinic.' },
  { icon: <Leaf size={22} />,   title: 'Clean & Comfortable Clinic',    desc: 'Sterile, calm environment designed for a relaxed dental visit.' },
  { icon: <MapPin size={22} />, title: 'Convenient Pune Location',      desc: 'Centrally located in Deccan Gymkhana, above Chitale Bandhu.' },
  { icon: <Heart size={22} />,  title: 'Patient-Focused Consultation',  desc: 'Treatment plans built around your needs and clinical examination.' },
]

export default function WhyUs() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-teal-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-4 block animate-fade-up">Why choose us</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 animate-fade-up animation-delay-100">
            A clinic built around your family
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-xl animate-fade-up animation-delay-200">
            We focus on what matters most — comfortable visits, modern treatment options, and clear, patient-focused care.
          </p>
        </div>
      </section>

      {/* Reasons */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3 block">Reasons</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-10">What sets Align32 apart</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/50 transition-all group">
                <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  {icon}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
