import { Users, Heart, Zap, Smile } from 'lucide-react'

const values = [
  { icon: <Users size={22} />,  title: 'Care for all ages',    desc: 'Children, adults, and seniors — comprehensive dental care for the whole family.' },
  { icon: <Heart size={22} />,  title: 'Patient-friendly',     desc: 'A calm, comfortable clinic experience built around the patient\'s needs.' },
  { icon: <Zap size={22} />,    title: 'Modern protocols',     desc: 'Clean and well-maintained clinic following current dental standards.' },
  { icon: <Smile size={22} />,  title: 'Smile-focused',        desc: 'Aesthetic and functional outcomes guided by individual clinical examination.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-teal-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-4 block animate-fade-up">About us</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 max-w-2xl animate-fade-up animation-delay-100">
            About Align32 Family Dental Care Center
          </h1>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl animate-fade-up animation-delay-200">
            Align32 Family Dental Care Center is a modern dental clinic focused on comprehensive dental care for patients of all age groups. The clinic provides preventive, cosmetic, restorative, orthodontic, and implant-related dental treatments in a clean and patient-friendly environment.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-3 block">Our values</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-10">What guides our care</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/40 transition-all group">
                <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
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
