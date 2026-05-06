import { Sparkles, Heart, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-warm-black via-burgundy/80 to-warm-black">
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B8860B' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-gold/20 via-transparent to-gold-light/20 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Top ornament */}
        <div className="ornament-divider justify-center mb-8">
          <span>✦</span>
        </div>

        {/* Subtitle */}
        <p className="text-gold-light/80 text-sm tracking-[0.4em] uppercase mb-6 font-medium">
          Brampton's Premier South Asian Bridal Boutique
        </p>

        {/* Main heading */}
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-[0.95] mb-6">
          Where Tradition<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-rose-gold to-gold-light">
            Meets Elegance
          </span>
        </h1>

        {/* Description */}
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Two locations. One mission — helping you find the outfit that makes you feel absolutely breathtaking on your most beautiful day.
        </p>

        {/* Social proof badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
            <Star size={14} className="text-gold" fill="#B8860B" />
            <span className="text-white text-sm">5.0★ Rating</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
            <Heart size={14} className="text-rose-gold" fill="#B76E79" />
            <span className="text-white text-sm">26.4K Loyal Followers</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
            <Sparkles size={14} className="text-gold-light" />
            <span className="text-white text-sm">178K Likes</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#collections"
            className="px-8 py-4 rounded-full text-white font-medium tracking-wide transition-all duration-300 gold-gradient hover:shadow-xl hover:shadow-gold/25 hover:scale-105 text-lg"
          >
            Explore Collections
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 rounded-full border border-white/30 text-white font-medium tracking-wide hover:bg-white/10 transition-all duration-300 text-lg"
          >
            Book a Fitting
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/50 to-transparent"></div>
        </div>
      </div>
    </section>
  )
}
