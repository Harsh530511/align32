const treatments = [
  { title: 'Orthodontic Treatment',           desc: 'Braces and alignment-focused treatment for improving teeth position and smile correction.',                                icon: '🦷' },
  { title: 'Clear Aligners / Invisible Braces', desc: 'Modern removable aligner options for patients looking for discreet teeth straightening.',                                icon: '✨' },
  { title: 'Dental Braces',                   desc: 'Conventional and advanced braces options for children, teens, and adults.',                                               icon: '😁' },
  { title: 'Dental Implants',                 desc: 'Replacement options for missing teeth based on clinical examination and treatment planning.',                              icon: '🏥' },
  { title: 'Ceramic Veneers / Crowns',        desc: 'Tooth restoration and cosmetic enhancement options for damaged or discolored teeth.',                                     icon: '💎' },
  { title: 'Zirconia Crowns',                 desc: 'Durable and aesthetic crown options for restoring tooth structure and smile appearance.',                                  icon: '⭐' },
  { title: 'Scaling and Polishing',           desc: 'Professional dental cleaning to maintain oral hygiene and gum health.',                                                   icon: '🪥' },
  { title: 'Tooth Extraction',                desc: 'Safe extraction procedures when a tooth cannot be saved or requires removal.',                                            icon: '🔬' },
  { title: 'Root Canal Treatment',            desc: 'Treatment to save infected or painful teeth where clinically suitable.',                                                  icon: '💉' },
  { title: 'Pediatric Dental Care',           desc: 'Dental care for children with a gentle and family-friendly approach.',                                                   icon: '👶' },
  { title: 'Cosmetic Dentistry',              desc: 'Smile improvement treatments such as veneers, crowns, whitening, and aesthetic corrections.',                             icon: '🌟' },
  { title: 'Preventive Dental Care',          desc: 'Regular checkups, cleaning, oral hygiene guidance, and early dental problem detection.',                                  icon: '🛡️' },
]

export default function Treatments() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-teal-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-4 block animate-fade-up">Our treatments</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 animate-fade-up animation-delay-100">
            Comprehensive dental care
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-xl animate-fade-up animation-delay-200">
            From routine cleanings to advanced orthodontics and implants — every treatment is planned around your clinical examination.
          </p>
        </div>
      </section>

      {/* Treatments grid */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map(({ title, desc, icon }) => (
              <div key={title} className="bg-gray-50 hover:bg-teal-50 rounded-2xl p-6 border border-gray-100 hover:border-teal-200 hover:-translate-y-0.5 transition-all group">
                <span className="text-3xl mb-4 block">{icon}</span>
                <h3 className="font-semibold text-gray-900 text-base mb-2 group-hover:text-teal-700 transition-colors">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured focus */}
      <section className="py-14 md:py-20 bg-teal-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-200 mb-3 block">Featured focus</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">Smile Alignment & Orthodontic Care</h2>
          <p className="text-teal-100 leading-relaxed max-w-2xl mb-3">
            Align32 Family Dental Care Center focuses on smile alignment and orthodontic solutions such as braces, clear aligners, and invisible orthodontics. Treatment options depend on the patient's dental condition, age, alignment needs, and clinical examination.
          </p>
          <p className="text-teal-200 text-sm leading-relaxed max-w-2xl">
            Treatment results, duration, and suitability vary from patient to patient and require professional dental consultation.
          </p>
        </div>
      </section>
    </>
  )
}
