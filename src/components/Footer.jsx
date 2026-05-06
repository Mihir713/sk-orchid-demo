import { Heart, Instagram, Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-warm-black text-white relative overflow-hidden">
      {/* Top decorative line */}
      <div className="h-1 bg-gradient-to-r from-gold via-rose-gold to-gold-light"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                <span className="font-heading text-lg font-bold">A</span>
              </div>
              <div>
                <h4 className="font-heading text-xl tracking-wide">Ambreen's Attire</h4>
                <span className="text-[0.6rem] tracking-[0.3em] uppercase text-gold/60">Bridal &amp; Formal</span>
              </div>
            </div>
            <p className="text-white/50 max-w-md leading-relaxed mb-6">
              Brampton's premier South Asian bridal boutique. Two locations, one mission — helping you find the outfit that makes you feel absolutely breathtaking on your most beautiful day.
            </p>
            <div className="flex items-center gap-3">
              <a 
                href="https://www.tiktok.com/@ambreensattire"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold/20 transition-colors"
              >
                <span className="text-sm">🎵</span>
              </a>
              <a 
                href="https://www.instagram.com/ambreensattire"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold/20 transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h5 className="font-heading font-bold text-gold mb-4">Explore</h5>
            <ul className="space-y-2">
              {[
                { name: 'Our Story', href: '#about' },
                { name: 'Collections', href: '#collections' },
                { name: 'Look Builder', href: '#look-builder' },
                { name: 'Bridal Journey', href: '#timeline' },
                { name: 'Visit Us', href: '#locations' }
              ].map(link => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/50 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-heading font-bold text-gold mb-4">Contact</h5>
            <ul className="space-y-2 text-sm text-white/50">
              <li>📞 (647) 332-4444</li>
              <li>📧 ambreensattire@gmail.com</li>
              <li>📍 1783 Steeles Ave W, Unit 8</li>
              <li>📍 6121 Mayfield Rd, Unit 23</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm flex items-center gap-1">
            Built with <Heart size={12} className="text-rose-gold" /> for Ambreen's Attire
          </p>
          <p className="text-white/30 text-sm">
            Demo website designed by Midgrove Designs • Brampton, ON
          </p>
        </div>
      </div>
    </footer>
  )
}
