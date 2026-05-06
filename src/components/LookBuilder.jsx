import { useState } from 'react'
import { Sparkles, Palette, Scissors, Heart, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react'

export default function LookBuilder() {
  const [selectedElements, setSelectedElements] = useState({
    outfit: null,
    fabric: null,
    color: null,
    embellishment: null
  })

  // Show back link when on standalone page
  const isStandalone = window.location.pathname.includes('look-builder')
  const [showResult, setShowResult] = useState(false)

  const options = {
    outfit: [
      { name: 'Lehenga', icon: '👗', desc: 'Classic three-piece ensemble with skirt, blouse, and dupatta' },
      { name: 'Sari', icon: '🧣', desc: 'Timeless six-to-nine-yard drape in your chosen fabric' },
      { name: 'Gown', icon: '✨', desc: 'Modern floor-length silhouette with contemporary styling' },
      { name: 'Anarkali', icon: '👑', desc: 'Fitted bodice with flared skirt, regal and flowing' }
    ],
    fabric: [
      { name: 'Silk', desc: 'Luxurious sheen, perfect for bridal grandeur' },
      { name: 'Velvet', desc: 'Rich texture, ideal for winter weddings' },
      { name: 'Chiffon', desc: 'Light and airy, flows beautifully' },
      { name: 'Brocade', desc: 'Intricate woven patterns, traditional elegance' }
    ],
    color: [
      { name: 'Burgundy', hex: '#800020', desc: 'Deep, romantic — the classic bridal choice' },
      { name: 'Gold', hex: '#B8860B', desc: 'Radiant, luminous — pure celebration' },
      { name: 'Emerald', hex: '#1B5E20', desc: 'Vivid, distinctive — stands apart' },
      { name: 'Navy', hex: '#1A237E', desc: 'Modern, sophisticated — unexpected beauty' },
      { name: 'Blush Pink', hex: '#DEB887', desc: 'Soft, dreamy — gentle elegance' },
      { name: 'Ivory', hex: '#FFFFF0', desc: 'Pure, timeless — the bride\'s signature' }
    ],
    embellishment: [
      { name: 'Zari Work', desc: 'Gold/silver thread embroidery — traditional luxury' },
      { name: 'Stone Work', desc: 'Crystal and bead embellishments — sparkling glamour' },
      { name: 'Mehndi Patterns', desc: 'Hand-embroidered henna-inspired motifs' },
      { name: 'Minimalist', desc: 'Clean lines, subtle detailing — modern bride' }
    ]
  }

  const toggleSelection = (category, option) => {
    setSelectedElements(prev => ({
      ...prev,
      [category]: prev[category] === option ? null : option
    }))
    setShowResult(false)
  }

  const allSelected = Object.values(selectedElements).every(v => v !== null)

  return (
    <>
      {isStandalone && (
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gold-pale/20">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <a href="/" className="inline-flex items-center gap-2 text-warm-black/60 hover:text-gold transition-colors text-sm font-medium">
              <ArrowLeft size={16} /> Back to Home
            </a>
          </div>
        </div>
      )}
    <section id="look-builder" className={`py-24 md:py-32 bg-white relative overflow-hidden ${isStandalone ? 'pt-16' : ''}`}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold-pale/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-burgundy/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Interactive Feature</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            Your Bridal <span className="text-gold">Look Builder</span>
          </h2>
          <p className="text-warm-black/70 text-lg max-w-2xl mx-auto">
            Mix and match elements to create your dream bridal look. When you find something you love, bring it to us — we'll make it real.
          </p>
          <div className="ornament-divider justify-center mt-8">
            <span>✧</span>
          </div>
        </div>

        {/* Builder grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Selection panel */}
          <div className="space-y-8">
            {Object.entries(options).map(([category, opts]) => (
              <div key={category} className="bg-cream rounded-xl p-6 border border-gold-pale/30">
                <h4 className="font-heading text-lg font-bold text-warm-black mb-4 capitalize flex items-center gap-2">
                  {category === 'outfit' && <Scissors size={18} className="text-gold" />}
                  {category === 'fabric' && <Palette size={18} className="text-gold" />}
                  {category === 'color' && <Sparkles size={18} className="text-gold" />}
                  {category === 'embellishment' && <Heart size={18} className="text-gold" />}
                  {category} Selection
                </h4>
                <div className="flex flex-wrap gap-3">
                  {opts.map((opt) => (
                    <button
                      key={opt.name}
                      onClick={() => toggleSelection(category, opt)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 border ${
                        selectedElements[category] === opt
                          ? 'border-gold bg-gold text-white shadow-md'
                          : 'border-gold-pale bg-white text-warm-black/70 hover:border-gold/50'
                      }`}
                    >
                      {category === 'outfit' && <span className="mr-1">{opt.icon}</span>}
                      {category === 'color' && (
                        <span className="mr-1 inline-block w-3 h-3 rounded-full" style={{ backgroundColor: opt.hex }}></span>
                      )}
                      {opt.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Submit button */}
            <button
              onClick={() => setShowResult(true)}
              disabled={!allSelected}
              className={`w-full py-4 rounded-xl font-medium text-lg transition-all duration-300 ${
                allSelected 
                  ? 'gold-gradient text-white shadow-lg shadow-gold/25 hover:shadow-xl' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {allSelected ? '✦ Generate My Look' : `Select all ${Object.keys(options).length} categories`}
            </button>
          </div>

          {/* Right - Preview panel */}
          <div className="relative">
            <div className={`rounded-2xl border border-gold/10 overflow-hidden transition-all duration-500 ${
              showResult && allSelected 
                ? 'bg-gradient-to-br from-gold-pale/30 via-cream to-burgundy/5' 
                : 'bg-gray-50'
            }`}>
              {showResult && allSelected ? (
                <div className="p-8">
                  <h4 className="font-heading text-2xl font-bold text-gold mb-6 text-center">Your Custom Look</h4>
                  
                  <div className="space-y-4">
                    {Object.entries(selectedElements).map(([key, val]) => (
                      <div key={key} className="bg-white rounded-xl p-4 flex items-start gap-4 shadow-sm">
                        <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center text-white font-heading font-bold text-xl shrink-0">
                          {val.icon || val.name[0]}
                        </div>
                        <div>
                          <div className="font-bold text-warm-black capitalize">{key}: {val.name}</div>
                          <div className="text-sm text-warm-black/60">{val.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-white rounded-xl text-center shadow-sm">
                    <p className="text-warm-black/70 mb-4">This look is inspired by your preferences — but made unique to you.</p>
                    <a 
                      href="#contact"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium gold-gradient hover:shadow-lg transition-all"
                    >
                      <Heart size={16} />
                      Bring This to Life at Our Boutique
                    </a>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-gold-pale/30 flex items-center justify-center mx-auto mb-4">
                    <Sparkles size={32} className="text-gold/50" />
                  </div>
                  <p className="text-warm-black/40 text-lg">
                    {allSelected 
                      ? 'Click "Generate My Look" to see your creation' 
                      : `Select options from all ${Object.keys(options).length} categories to get started`
                    }
                  </p>
                </div>
              )}
            </div>

            {/* Floating decoration */}
            <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full bg-gold/10 blur-xl"></div>
          </div>
        </div>

        {/* Info note */}
        <div className="mt-12 text-center">
          <p className="text-warm-black/50 text-sm italic">
            Our stylists at Ambreen's Attire will refine your selection with expert knowledge of fabrics, fits, and current trends.
          </p>
        </div>
      </div>
    </section>
    </>
  )
}
