import { useState } from 'react'
import { Sparkles, Heart, Star, ArrowRight, Palette, Scissors } from 'lucide-react'

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState('all')

  const collections = [
    {
      id: 'bridal',
      name: 'Bridal Collection',
      icon: <Sparkles size={24} />,
      description: 'Your big day deserves the extraordinary. Exquisite lehengas, saris, and gowns crafted with intricate embroidery and premium fabrics.',
      items: ['Embroidered Lehengas', 'Bridal Saris', 'Designer Gowns', 'Jewel-Toned Ensembles'],
      color: 'from-burgundy to-burgundy-light',
      tag: 'Most Popular'
    },
    {
      id: 'formal',
      name: 'Formal & Evening',
      icon: <Star size={24} />,
      description: 'Weddings, receptions, and every celebration in between. Stand out with outfits that turn heads the moment you walk in.',
      items: ['Cocktail Dresses', 'Evening Wear', 'Reception Looks', 'Party Ensembles'],
      color: 'from-gold to-rose-gold',
      tag: 'New Season'
    },
    {
      id: 'traditional',
      name: 'Traditional Wear',
      icon: <Scissors size={24} />,
      description: 'Rooted in culture, refined for today. Classic designs passed down through generations, reimagined with modern craftsmanship.',
      items: ['Classic Lehengas', 'Anarkali Suits', 'Salwar Kameez', 'Traditional Saris'],
      color: 'from-emerald to-teal-700',
      tag: null
    },
    {
      id: 'contemporary',
      name: 'Contemporary Fusion',
      icon: <Palette size={24} />,
      description: 'Where East meets West. Modern silhouettes with traditional detailing — for the bride who writes her own rules.',
      items: ['Fusion Gowns', 'Modern Indo-Western', 'Contemporary Suits', 'Trend-Forward Looks'],
      color: 'from-navy to-indigo-700',
      tag: 'Trending'
    }
  ]

  const filtered = activeCategory === 'all' 
    ? collections 
    : collections.filter(c => c.id === activeCategory)

  return (
    <section id="collections" className="py-24 md:py-32 bg-gradient-to-b from-cream to-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Our Collections</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            Find Your <span className="text-gold">Signature</span> Look
          </h2>
          <p className="text-warm-black/70 text-lg max-w-2xl mx-auto">
            From bridal grandeur to celebration-ready elegance — discover outfits that speak to your style, heritage, and the moment.
          </p>
          <div className="ornament-divider justify-center mt-8">
            <span>◆</span>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'gold-gradient text-white shadow-lg shadow-gold/25'
                : 'bg-white text-warm-black/60 border border-gold/20 hover:border-gold/50'
            }`}
          >
            All Collections
          </button>
          {collections.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'gold-gradient text-white shadow-lg shadow-gold/25'
                  : 'bg-white text-warm-black/60 border border-gold/20 hover:border-gold/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Collection cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((collection) => (
            <div 
              key={collection.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-gold/5 card-hover border border-gold-pale/30"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${collection.color} p-6 text-white relative`}>
                {collection.tag && (
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/20 text-xs font-medium backdrop-blur-sm">
                    {collection.tag}
                  </span>
                )}
                <div className="flex items-center gap-3 mb-2">
                  <span className="opacity-80">{collection.icon}</span>
                  <h3 className="font-heading text-xl font-bold">{collection.name}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-warm-black/70 mb-6 leading-relaxed">{collection.description}</p>
                
                <div className="space-y-3 mb-6">
                  {collection.items.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gold"></div>
                      <span className="text-warm-black/80 text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <button className="inline-flex items-center gap-2 text-gold font-medium text-sm hover:gap-3 transition-all duration-300">
                  View Collection <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-warm-black/60 mb-4 text-lg">Can't find exactly what you're looking for?</p>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium tracking-wide gold-gradient hover:shadow-xl hover:shadow-gold/25 transition-all duration-300"
          >
            <Heart size={18} />
            Request a Custom Piece
          </a>
        </div>
      </div>
    </section>
  )
}
