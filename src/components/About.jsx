import { MapPin, Heart, Sparkles } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" fill="#B8860B">
          <path d="M0 0 L30 0 L30 30 L0 30 Z" />
          <circle cx="15" cy="15" r="3" fill="#B8860B" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-5 rotate-180">
        <svg viewBox="0 0 100 100" fill="#B8860B">
          <path d="M0 0 L30 0 L30 30 L0 30 Z" />
          <circle cx="15" cy="15" r="3" fill="#B8860B" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Our Story</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            More Than a Boutique —<br />
            <span className="text-gold">Your Bridal Home</span>
          </h2>
          <div className="ornament-divider justify-center">
            <span>❋</span>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Story */}
          <div className="space-y-6">
            <p className="text-lg text-warm-black/80 leading-relaxed">
              Ambreen's Attire started with a simple idea: every South Asian bride deserves to walk into a boutique where she feels <strong className="text-gold">seen</strong>. Not just as a customer — but as the most important person in the room.
            </p>
            <p className="text-lg text-warm-black/80 leading-relaxed">
              Today, with <strong className="text-burgundy">two locations</strong> in Brampton and a community of over <strong className="text-burgundy">26,000 followers</strong> who trust our style advice every single day, that idea has grown into something beautiful.
            </p>
            <p className="text-lg text-warm-black/80 leading-relaxed">
              Our collections span the full spectrum of South Asian bridal fashion — from classic <em>lehengas</em> and <em>saris</em> to modern <em>anarkalis</em>, <em>gowns</em>, and evening wear. Every piece is handpicked to celebrate the richness of our culture while embracing contemporary elegance.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-gold">2</div>
                <div className="text-sm text-warm-black/60 mt-1">Locations</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-burgundy">26K+</div>
                <div className="text-sm text-warm-black/60 mt-1">Community</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-3xl font-bold text-emerald">5.0★</div>
                <div className="text-sm text-warm-black/60 mt-1">Rating</div>
              </div>
            </div>
          </div>

          {/* Right - Visual elements */}
          <div className="relative">
            {/* Main card */}
            <div className="bg-gradient-to-br from-gold-pale/50 to-cream rounded-2xl p-8 border border-gold/10 shadow-xl shadow-gold/5">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-6 text-center shadow-sm card-hover">
                  <Sparkles size={28} className="text-gold mx-auto mb-3" />
                  <h4 className="font-heading font-bold text-warm-black mb-1">Curated Selection</h4>
                  <p className="text-sm text-warm-black/60">Every piece chosen for quality, detail, and that special "wow" factor</p>
                </div>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm card-hover">
                  <Heart size={28} className="text-burgundy mx-auto mb-3" />
                  <h4 className="font-heading font-bold text-warm-black mb-1">Personal Touch</h4>
                  <p className="text-sm text-warm-black/60">Styling advice that actually understands your vision</p>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm card-hover">
                <MapPin size={28} className="text-emerald mb-3" />
                <h4 className="font-heading font-bold text-warm-black mb-1">Two Brampton Locations</h4>
                <p className="text-sm text-warm-black/60">Steeles Ave W &amp; Mayfield Rd — both welcoming you with open arms</p>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full gold-gradient opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-burgundy/10 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
