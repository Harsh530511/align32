import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react'

const hours = [
  { day: 'Monday – Saturday', time: '9:30 AM – 1:00 PM · 5:00 PM – 8:00 PM' },
  { day: 'Sunday',             time: 'Closed / By Appointment' },
]

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-teal-50 via-white to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-teal-600 mb-4 block animate-fade-up">Contact</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 animate-fade-up animation-delay-100">
            Get in touch
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-xl animate-fade-up animation-delay-200">
            Visit us at Deccan Gymkhana, Pune or reach out via phone or WhatsApp to book your appointment.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10">
          {/* Info cards */}
          <div className="flex flex-col gap-5">
            {/* Address */}
            <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/40 transition-all">
              <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1.5">Address</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Unit No 104B, Princeton Plaza, above Chitale Bandhu, Deccan Gymkhana, Pune, Maharashtra 411004, India</p>
                <a href="https://maps.app.goo.gl/JpbnSCiukYYjFvKH7" target="_blank" rel="noopener noreferrer" className="text-teal-600 text-sm font-medium mt-2 inline-block hover:text-teal-700 transition-colors">
                  View on Google Maps →
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/40 transition-all">
              <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <Phone size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1.5">Phone</h3>
                <a href="tel:+918010497391" className="text-teal-700 font-medium hover:text-teal-600 transition-colors">+91 80104 97391</a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/40 transition-all">
              <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <MessageCircle size={20} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1.5">WhatsApp</h3>
                <a href="https://wa.me/918010497391" target="_blank" rel="noopener noreferrer" className="text-teal-700 font-medium hover:text-teal-600 transition-colors">
                  Chat on WhatsApp →
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50/40 transition-all">
              <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <Clock size={20} />
              </span>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Clinic Hours</h3>
                <div className="space-y-1.5">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between gap-4 text-sm">
                      <span className="text-gray-500">{day}</span>
                      <span className="text-gray-700 font-medium text-right">{time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map embed + quick actions */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-gray-100 h-64 md:h-80 shadow-sm">
              <iframe
                title="Align32 Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.5!2d73.8427!3d18.5089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06b4d!2sDeccan+Gymkhana+Pune!5e0!3m2!1sen!2sin!4v1699999999999"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="bg-teal-700 rounded-2xl p-6 text-white">
              <h3 className="font-display text-xl font-semibold mb-2">Book a Consultation</h3>
              <p className="text-teal-100 text-sm mb-5 leading-relaxed">
                Reach out via call or WhatsApp to schedule your appointment with Dr. Pratik Doshi at Align32 Family Dental Care Center.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+918010497391" className="flex-1 text-center py-2.5 rounded-xl bg-white text-teal-800 font-semibold text-sm hover:bg-teal-50 transition-colors">
                  📞 Call Now
                </a>
                <a href="https://wa.me/918010497391" target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 rounded-xl bg-teal-600 border border-teal-400 text-white font-semibold text-sm hover:bg-teal-500 transition-colors">
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
