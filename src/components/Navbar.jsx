import { useState, useEffect } from 'react'
import { Menu, X, MapPin, Phone } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Our Story', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Look Builder', href: '#look-builder' },
    { name: 'Bridal Journey', href: '#timeline' },
    { name: 'Visit Us', href: '#locations' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-gold/5 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
            scrolled ? 'bg-gradient-to-br from-gold to-gold-light' : 'bg-white/90'
          }`}>
            <span className="text-warm-black font-heading text-lg font-bold">A</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-heading text-xl tracking-wide transition-colors ${
              scrolled ? 'text-warm-black' : 'text-white'
            }`}>
              Ambreen's Attire
            </span>
            <span className={`text-[0.65rem] tracking-[0.3em] uppercase transition-colors ${
              scrolled ? 'text-gold' : 'text-gold-light/80'
            }`}>
              Bridal &amp; Formal
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className={`text-sm tracking-wide transition-all duration-300 hover:opacity-100 ${
                scrolled 
                  ? 'text-warm-black/70 hover:text-gold' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:6473324444"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 gold-gradient text-white hover:shadow-lg hover:shadow-gold/25 hover:scale-105"
          >
            <Phone size={14} />
            Book Appointment
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden p-2 rounded-full transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X size={24} className={scrolled ? 'text-warm-black' : 'text-white'} />
          ) : (
            <Menu size={24} className={scrolled ? 'text-warm-black' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-md shadow-xl transition-all duration-300 ${
        menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg text-warm-black/80 hover:text-gold py-2 border-b border-gold-pale/30 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:6473324444"
            className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-medium gold-gradient"
          >
            <Phone size={16} />
            Call (647) 332-4444
          </a>
        </div>
      </div>
    </nav>
  )
}
