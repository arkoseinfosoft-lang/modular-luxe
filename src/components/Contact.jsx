import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'

export default function Contact({ onBook }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = (e) => {
    e.preventDefault()
    // Frontend-only demo submission. Wire this to /api/contact or a service
    // like Formspree / Resend if you want real email delivery.
    setSent(true)
  }

  return (
    <section id="contact" className="relative bg-charcoal text-ivory py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2">
          <Reveal>
            <p className="text-gold text-[12px] tracking-[0.4em] uppercase mb-4">Get In Touch</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-8">
              Let's Design Your Next Space
            </h2>
            <p className="text-ivory/60 font-light mb-10 leading-relaxed">
              Book a free design consultation, or reserve your production slot with a secure
              online deposit.
            </p>
          </Reveal>

          <div className="space-y-6">
            {[
              { icon: MapPin, label: 'Studio', value: 'Civil Lines, Kanpur, Uttar Pradesh, India' },
              { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
              { icon: Mail, label: 'Email', value: 'studio@lumiere.example' },
            ].map((c, i) => (
              <Reveal key={c.label} delay={i * 0.1} className="flex items-start gap-4">
                <c.icon size={20} className="text-gold mt-1 shrink-0" />
                <div>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-ivory/40">{c.label}</p>
                  <p className="text-ivory/85">{c.value}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <button
              onClick={onBook}
              className="mt-10 inline-flex items-center gap-2 bg-gold text-charcoal px-8 py-4 text-[12px] tracking-[0.25em] uppercase hover:bg-ivory transition-colors duration-400"
            >
              Book Consultation &amp; Pay Deposit
            </button>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-3" delay={0.15}>
          <form onSubmit={submit} className="bg-ivory text-charcoal p-8 md:p-12">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full min-h-[320px] flex flex-col items-center justify-center text-center"
              >
                <CheckCircle2 size={48} className="text-gold mb-4" />
                <h3 className="font-display text-2xl mb-2">Message Sent</h3>
                <p className="text-stone text-sm max-w-xs">
                  Thank you, {form.name.split(' ')[0] || 'there'}. Our design team will reach out within one
                  business day.
                </p>
              </motion.div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="text-[11px] tracking-widest uppercase text-stone mb-1 block">Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full border-b border-charcoal/20 focus:border-gold outline-none py-2.5 bg-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] tracking-widest uppercase text-stone mb-1 block">Email</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full border-b border-charcoal/20 focus:border-gold outline-none py-2.5 bg-transparent"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <label className="text-[11px] tracking-widest uppercase text-stone mb-1 block">Tell us about your project</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full border-b border-charcoal/20 focus:border-gold outline-none py-2.5 bg-transparent resize-none mb-8"
                  placeholder="Kitchen size, style preferences, timeline…"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 border border-charcoal px-8 py-3.5 text-[12px] tracking-[0.25em] uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-400"
                >
                  Send Message <Send size={15} />
                </button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
