import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      text: "I found my perfect lehenga here. The stylists actually understood what I wanted — not just showing me random dresses. They pulled pieces that matched my vision and then made it even better.",
      author: "Priya S.",
      role: "Bride, December 2025",
      rating: 5
    },
    {
      text: "Best bridal shopping experience in Brampton, hands down. Two locations, incredible selection, and the staff treats you like family. My mother-in-law was so impressed with my outfit everyone asked where it was from.",
      author: "Anjali M.",
      role: "Bride, March 2026",
      rating: 5
    },
    {
      text: "I followed Ambreen's Attire on TikTok for months before finally visiting. The in-store experience was even better than the videos — they have pieces you can't see on camera that are absolutely stunning.",
      author: "Meera K.",
      role: "Bride, January 2026",
      rating: 5
    },
    {
      text: "My sister and I both got our outfits here for the same wedding. They helped us coordinate colours without matching — we looked amazing together but completely different. That's skill.",
      author: "Nisha R.",
      role: "Guest, February 2026",
      rating: 5
    }
  ]

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white to-cream relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold-pale/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">What Our Brides Say</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            Real Stories, <span className="text-gold">Real Brides</span>
          </h2>
          <p className="text-warm-black/70 text-lg max-w-2xl mx-auto">
            Our 5.0★ rating isn't just a number — it's the result of thousands of brides who walked in with a dream and walked out feeling like royalty.
          </p>
          <div className="ornament-divider justify-center mt-8">
            <span>❋</span>
          </div>
        </div>

        {/* Social proof bar */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gold-pale/30 mb-12 flex flex-wrap items-center justify-center gap-8">
          <div className="text-center">
            <div className="font-heading text-3xl font-bold text-gold flex items-center justify-center gap-1">
              5.0 <Star size={20} className="text-gold" fill="#B8860B" />
            </div>
            <div className="text-sm text-warm-black/60 mt-1">Google Rating</div>
          </div>
          <div className="w-px h-12 bg-gold-pale hidden md:block"></div>
          <div className="text-center">
            <div className="font-heading text-3xl font-bold text-burgundy">26.4K</div>
            <div className="text-sm text-warm-black/60 mt-1">TikTok Followers</div>
          </div>
          <div className="w-px h-12 bg-gold-pale hidden md:block"></div>
          <div className="text-center">
            <div className="font-heading text-3xl font-bold text-emerald">178K+</div>
            <div className="text-sm text-warm-black/60 mt-1">Total Likes</div>
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="bg-white rounded-xl p-8 shadow-lg border border-gold-pale/20 card-hover relative"
            >
              {/* Quote mark */}
              <Quote size={32} className="text-gold-pale absolute top-6 right-6" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array(t.rating).fill(null).map((_, j) => (
                  <Star key={j} size={16} className="text-gold" fill="#B8860B" />
                ))}
              </div>

              {/* Text */}
              <p className="text-warm-black/80 leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-white font-heading font-bold">
                  {t.author[0]}
                </div>
                <div>
                  <div className="font-bold text-warm-black text-sm">{t.author}</div>
                  <div className="text-gold/60 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* TikTok CTA */}
        <div className="text-center mt-12">
          <a 
            href="https://www.tiktok.com/@ambreensattire"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/30 text-warm-black font-medium hover:bg-gold-pale/20 transition-all duration-300"
          >
            Follow Us on TikTok
            <span className="text-gold">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
