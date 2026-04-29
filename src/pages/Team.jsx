import { Link } from 'react-router-dom'

export default function Team() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-teal-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-4 block animate-fade-up">Our Doctor</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 animate-fade-up animation-delay-100">
            Meet the Doctor
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-xl animate-fade-up animation-delay-200">
            Led by an experienced orthodontist committed to providing the highest quality dental care for families in Pune.
          </p>
        </div>
      </section>

      {/* Doctor card */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Top color band */}
            <div className="h-24 bg-gradient-to-r from-teal-600 to-teal-400" />
            <div className="px-8 pb-8 -mt-10">
              <div className="w-20 h-20 rounded-2xl bg-teal-700 flex items-center justify-center text-white font-bold text-3xl border-4 border-white shadow-md mb-5">
                PD
              </div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-1">Dr. Pratik Doshi</h2>
              <p className="text-teal-600 font-semibold text-sm mb-4">Orthodontist / Dentist</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Dr. Pratik Doshi leads Align32 Family Dental Care Center with a focus on orthodontic treatment, clear aligners, and comprehensive family dental care. With a patient-first approach, Dr. Doshi ensures every patient receives personalized care tailored to their individual dental needs.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  'Orthodontic Treatment',
                  'Clear Aligners',
                  'Dental Braces',
                  'Family Dental Care',
                  'Cosmetic Dentistry',
                  'Preventive Care',
                ].map(sp => (
                  <span key={sp} className="text-xs text-teal-700 bg-teal-50 border border-teal-100 px-3 py-1.5 rounded-lg font-medium">
                    {sp}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <Link to="/contact" className="px-5 py-2.5 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition-colors">
                  Book Appointment
                </Link>
                <a href="tel:+918010497391" className="px-5 py-2.5 rounded-xl border border-teal-200 text-teal-700 font-semibold text-sm hover:bg-teal-50 transition-colors">
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
