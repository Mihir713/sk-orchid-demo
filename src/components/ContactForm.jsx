import { useState } from 'react'
import { Phone, Mail, MapPin, Calendar, Sparkles } from 'lucide-react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: 'steeles',
    occasion: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="contact" className="py-24 md:py-32 bg-white relative">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="w-20 h-20 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6">
            <Sparkles size={32} className="text-white" />
          </div>
          <h3 className="font-heading text-3xl font-bold text-warm-black mb-4">Thank You!</h3>
          <p className="text-warm-black/70 text-lg mb-8">
            We've received your inquiry and will reach out within 24 hours to schedule your appointment.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="text-gold font-medium hover:underline"
          >
            Send another inquiry
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-b from-cream to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-burgundy/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Get In Touch</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-warm-black mt-3 mb-6">
            Start Your <span className="text-gold">Bridal Journey</span>
          </h2>
          <p className="text-warm-black/70 text-lg max-w-2xl mx-auto">
            Whether you're browsing or ready to book — we'd love to hear from you. Every great outfit starts with a conversation.
          </p>
          <div className="ornament-divider justify-center mt-8">
            <span>✧</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left - Contact info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Direct contact */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gold-pale/20">
              <h4 className="font-heading font-bold text-warm-black mb-6 flex items-center gap-2">
                <Phone size={18} className="text-gold" />
                Contact Us Directly
              </h4>
              <div className="space-y-4">
                <a href="tel:6473324444" className="flex items-center gap-3 text-warm-black/80 hover:text-gold transition-colors">
                  <Phone size={16} className="text-gold shrink-0" />
                  <span>(647) 332-4444</span>
                </a>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-gold shrink-0" />
                  <span className="text-warm-black/70">ambreensattire@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Quick info */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gold-pale/20">
              <h4 className="font-heading font-bold text-warm-black mb-4 flex items-center gap-2">
                <MapPin size={18} className="text-gold" />
                Our Locations
              </h4>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-bold text-warm-black block">Steeles Location</span>
                  <span className="text-warm-black/60">1783 Steeles Ave W, Unit 8</span>
                </div>
                <div>
                  <span className="font-bold text-warm-black block">Mayfield Location</span>
                  <span className="text-warm-black/60">6121 Mayfield Rd, Unit 23</span>
                </div>
              </div>
            </div>

            {/* What to expect */}
            <div className="bg-gradient-to-br from-gold-pale/30 to-cream rounded-xl p-6 border border-gold-pale/30">
              <h4 className="font-heading font-bold text-warm-black mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-gold" />
                What to Expect
              </h4>
              <ul className="space-y-2 text-sm text-warm-black/70">
                <li>✓ Personal stylist assigned to your appointment</li>
                <li>✓ 60-90 minute fitting session</li>
                <li>✓ Complimentary styling consultation</li>
                <li>✓ Bring your partner or best friend</li>
                <li>✓ No pressure — take your time</li>
              </ul>
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl border border-gold-pale/20">
              <h4 className="font-heading text-xl font-bold text-warm-black mb-6">Request an Appointment</h4>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-warm-black/70 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold-pale/50 bg-cream focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-warm-black placeholder:text-warm-black/30"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-warm-black/70 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold-pale/50 bg-cream focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-warm-black placeholder:text-warm-black/30"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-warm-black/70 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(647) 000-0000"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold-pale/50 bg-cream focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-warm-black placeholder:text-warm-black/30"
                  />
                </div>

                {/* Location preference */}
                <div>
                  <label className="block text-sm font-medium text-warm-black/70 mb-2">Preferred Location</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gold-pale/50 bg-cream focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-warm-black"
                  >
                    <option value="steeles">Steeles Ave W</option>
                    <option value="mayfield">Mayfield Rd</option>
                    <option value="no-preference">No Preference</option>
                  </select>
                </div>

                {/* Occasion */}
                <div>
                  <label className="block text-sm font-medium text-warm-black/70 mb-2">Occasion</label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gold-pale/50 bg-cream focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-warm-black"
                  >
                    <option value="">Select occasion</option>
                    <option value="bridal">Bridal Shopping</option>
                    <option value="reception">Reception / Formal</option>
                    <option value="mehndi">Mehndi / Sangeet</option>
                    <option value="guest">Wedding Guest</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-warm-black/70 mb-2">Tell Us More</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your vision, preferred colours, or any specific requirements..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gold-pale/50 bg-cream focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all text-warm-black placeholder:text-warm-black/30 resize-none"
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 py-4 rounded-xl text-white font-medium text-lg tracking-wide gold-gradient hover:shadow-xl hover:shadow-gold/25 transition-all duration-300"
              >
                ✦ Request Appointment
              </button>

              <p className="text-center text-warm-black/40 text-xs mt-4">
                We'll respond within 24 hours. Your information stays private.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
