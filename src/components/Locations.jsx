import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'

export default function Locations() {
  const locations = [
    {
      name: 'Ambreen\'s Attire — Steeles',
      address: '1783 Steeles Ave W, Unit 8, Brampton, ON',
      phone: '(647) 332-4444',
      hours: {
        mon: '10:00 AM – 7:00 PM',
        tue: '10:00 AM – 7:00 PM',
        wed: '10:00 AM – 7:00 PM',
        thu: '10:00 AM – 7:00 PM',
        fri: '10:00 AM – 7:00 PM',
        sat: '10:00 AM – 8:00 PM',
        sun: '12:00 PM – 5:00 PM'
      },
      features: ['Full Bridal Collection', 'Custom Alterations', 'Private Appointments Available'],
      accent: 'gold'
    },
    {
      name: 'Ambreen\'s Attire — Mayfield',
      address: '6121 Mayfield Rd, Unit 23, Brampton, ON',
      phone: '(647) 332-4444',
      hours: {
        mon: '10:00 AM – 7:00 PM',
        tue: '10:00 AM – 7:00 PM',
        wed: '10:00 AM – 7:00 PM',
        thu: '10:00 AM – 7:00 PM',
        fri: '10:00 AM – 7:00 PM',
        sat: '10:00 AM – 8:00 PM',
        sun: '12:00 PM – 5:00 PM'
      },
      features: ['Full Bridal Collection', 'Formal Wear', 'Walk-ins Welcome'],
      accent: 'burgundy'
    }
  ]

  return (
    <section id="locations" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-pale to-transparent opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Visit Us</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            Two Locations, <span className="text-gold">One Experience</span>
          </h2>
          <p className="text-warm-black/70 text-lg max-w-2xl mx-auto">
            Both boutiques in Brampton are designed to make you feel at home. Come as you are — leave feeling extraordinary.
          </p>
          <div className="ornament-divider justify-center mt-8">
            <span>✦</span>
          </div>
        </div>

        {/* Location cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {locations.map((loc, index) => (
            <div 
              key={index}
              className={`rounded-2xl overflow-hidden border border-gold-pale/30 shadow-lg shadow-gold/5 card-hover`}
            >
              {/* Accent bar */}
              <div className={`h-2 bg-gradient-to-r ${
                index === 0 ? 'from-gold to-rose-gold' : 'from-burgundy to-burgundy-light'
              }`}></div>

              <div className="p-8">
                {/* Store name */}
                <h3 className="font-heading text-2xl font-bold text-warm-black mb-1">
                  {loc.name}
                </h3>
                <div className="ornament-divider justify-start mb-6" style={{ width: '100%' }}>
                  <span style={{ fontSize: '0.8rem' }}>◆</span>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 mb-6">
                  <MapPin size={20} className="text-gold mt-1 shrink-0" />
                  <div>
                    <p className="text-warm-black/80">{loc.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 mb-6">
                  <Phone size={20} className="text-gold shrink-0" />
                  <a 
                    href={`tel:${loc.phone.replace(/\s/g, '')}`}
                    className="text-gold font-medium hover:underline"
                  >
                    {loc.phone}
                  </a>
                </div>

                {/* Hours */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={18} className="text-gold" />
                    <span className="font-bold text-warm-black">Store Hours</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                    {Object.entries(loc.hours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="text-warm-black/60 capitalize">{day}</span>
                        <span className="text-warm-black/80">{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <span className="font-bold text-warm-black block mb-3">What We Offer</span>
                  <div className="space-y-2">
                    {loc.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                        <span className="text-sm text-warm-black/70">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a 
                  href={`https://www.google.com/maps/search/${encodeURIComponent(loc.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium text-sm transition-all duration-300 ${
                    index === 0 
                      ? 'gold-gradient hover:shadow-lg hover:shadow-gold/25' 
                      : 'burgundy-gradient hover:shadow-lg hover:shadow-burgundy/25'
                  }`}
                >
                  Get Directions <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="mt-12 bg-gold-pale/20 rounded-2xl p-8 text-center border border-gold-pale/30">
          <MapPin size={32} className="text-gold mx-auto mb-3" />
          <p className="text-warm-black/60">Both locations are easily accessible from Highway 410 and Queen Elizabeth Way.</p>
          <p className="text-warm-black/40 text-sm mt-1">Free parking available at both locations.</p>
        </div>
      </div>
    </section>
  )
}
