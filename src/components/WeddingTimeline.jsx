import { useState } from 'react'
import { Calendar, ShoppingBag, Scissors, Sparkles, Heart, MapPin, ChevronUp, ChevronDown } from 'lucide-react'

export default function WeddingTimeline() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      icon: <Calendar size={28} />,
      title: 'Dream It',
      description: 'Scroll through our TikTok and Instagram for inspiration. See what catches your eye — that lehenga, that colour, that detail. Tell us what resonates.',
      tip: 'Save your favourite posts — our stylists love working from visual references.'
    },
    {
      icon: <ShoppingBag size={28} />,
      title: 'Visit Us',
      description: 'Walk into either of our Brampton locations. No appointment needed, but booking one means your stylist is waiting with the right pieces ready.',
      tip: 'Come with a partner, sister, or best friend — your opinion matters most.'
    },
    {
      icon: <Scissors size={28} />,
      title: 'Try On',
      description: 'Our stylists pull pieces based on your vision — then you try, feel, and discover. Sometimes the outfit you didn\'t imagine is the one that takes your breath away.',
      tip: 'Allow 60-90 minutes. The best bridal sessions are unhurried.'
    },
    {
      icon: <Sparkles size={28} />,
      title: 'Customize',
      description: 'Love the look but want it to be yours? We adjust colours, add embellishments, refine the fit. Every piece can be personalized to match your exact vision.',
      tip: 'Custom work typically adds 2-4 weeks to the timeline.'
    },
    {
      icon: <Heart size={28} />,
      title: 'Perfect It',
      description: 'Final fitting. The piece is adjusted, accessorized, and perfected. You walk in as a bride-to-be and walk out as the most beautiful version of yourself.',
      tip: 'Bring your veil, jewellery, and shoes for the final fitting.'
    },
    {
      icon: <MapPin size={28} />,
      title: 'Show Up',
      description: 'Your big day. You wear the outfit you chose with us, and every person who sees you will know — this was made for you.',
      tip: 'Tag us in your photos! We love seeing our brides on their special day.'
    }
  ]

  return (
    <section id="timeline" className="py-24 md:py-32 bg-gradient-to-b from-cream to-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">The Bridal Journey</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            From Dream to <span className="text-gold">Reality</span>
          </h2>
          <p className="text-warm-black/70 text-lg max-w-2xl mx-auto">
            Every bride's journey with Ambreen's Attire is unique. Here's what the experience looks like — and how we make it effortless.
          </p>
          <div className="ornament-divider justify-center mt-8">
            <span>❋</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold-light to-transparent hidden md:block"></div>

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`relative flex items-start gap-6 md:gap-12 transition-all duration-500 ${
                  activeStep === index ? 'opacity-100 scale-[1.02]' : 'opacity-70'
                }`}
              >
                {/* Icon marker */}
                <div className={`shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 z-10 ${
                  activeStep === index 
                    ? 'gold-gradient text-white shadow-lg shadow-gold/30' 
                    : 'bg-cream border-2 border-gold-pale text-gold'
                }`}>
                  {step.icon}
                </div>

                {/* Content */}
                <div 
                  className={`flex-1 bg-white rounded-xl p-6 shadow-lg transition-all duration-300 border ${
                    activeStep === index 
                      ? 'border-gold/30 shadow-xl shadow-gold/10' 
                      : 'border-gold-pale/20'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-gold/40 text-sm font-mono">STEP {index + 1}</span>
                    <h3 className="font-heading text-2xl font-bold text-warm-black">{step.title}</h3>
                  </div>
                  <p className="text-warm-black/70 mb-4 leading-relaxed">{step.description}</p>
                  <div className="bg-gold-pale/30 rounded-lg p-3">
                    <p className="text-gold text-sm font-medium">💡 Pro tip: {step.tip}</p>
                  </div>
                </div>

                {/* Click to expand */}
                <button 
                  onClick={() => setActiveStep(index)}
                  className="shrink-0 md:hidden w-8 h-8 rounded-full bg-gold-pale/30 flex items-center justify-center text-gold"
                >
                  {activeStep === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-warm-black/60 mb-4 text-lg">Ready to start your journey?</p>
          <a 
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium tracking-wide gold-gradient hover:shadow-xl hover:shadow-gold/25 transition-all duration-300 text-lg"
          >
            <Heart size={18} />
            Book Your First Appointment
          </a>
        </div>
      </div>
    </section>
  )
}
