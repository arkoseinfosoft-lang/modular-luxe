import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Loader2, ShieldCheck, AlertTriangle } from 'lucide-react'
import { PACKAGES } from '../data/products'

export default function PaymentModal({ open, onClose, initialPackageId }) {
  const [packageId, setPackageId] = useState(initialPackageId || 'signature')
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [status, setStatus] = useState('idle') // idle | loading | error | notConfigured
  const [errorMsg, setErrorMsg] = useState('')

  const pkg = PACKAGES.find((p) => p.id === packageId) || PACKAGES[1]

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handlePay = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) {
      setErrorMsg('Please fill in your name and email to continue.')
      setStatus('error')
      return
    }
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageName: `LUMIÈRE — ${pkg.name} Package`,
          amount: pkg.price * 100, // paise
          currency: 'inr',
          customerEmail: form.email,
          customerName: form.name,
        }),
      })
      const data = await res.json()

      if (data.notConfigured) {
        setStatus('notConfigured')
        return
      }
      if (data.url) {
        window.location.href = data.url
        return
      }
      throw new Error(data.error || 'Something went wrong. Please try again.')
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center bg-charcoal/70 backdrop-blur-sm px-0 sm:px-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-ivory w-full sm:max-w-3xl sm:rounded-sm max-h-[92vh] overflow-y-auto"
          >
            <button onClick={onClose} className="absolute top-5 right-5 text-charcoal/60 hover:text-charcoal z-10">
              <X size={24} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Package selector */}
              <div className="bg-charcoal text-ivory p-8 md:p-10">
                <p className="text-gold text-[11px] tracking-[0.35em] uppercase mb-2">Book &amp; Pay Deposit</p>
                <h3 className="font-display text-3xl mb-6">Reserve Your Design Slot</h3>

                <div className="space-y-3">
                  {PACKAGES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPackageId(p.id)}
                      className={`w-full text-left border p-4 transition-colors ${
                        packageId === p.id ? 'border-gold bg-ivory/5' : 'border-ivory/15 hover:border-ivory/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg flex items-center gap-2">
                          {p.name}
                          {p.popular && (
                            <span className="text-[9px] tracking-widest uppercase bg-gold text-charcoal px-2 py-0.5 rounded-full">
                              Popular
                            </span>
                          )}
                        </span>
                        <span className="text-gold-light text-sm">{p.display}</span>
                      </div>
                      <p className="text-ivory/50 text-xs mt-1">{p.tagline}</p>
                    </button>
                  ))}
                </div>

                <ul className="mt-8 space-y-2.5">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ivory/70">
                      <Check size={16} className="text-gold shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-2 text-ivory/40 text-xs">
                  <ShieldCheck size={16} />
                  Secured checkout powered by Stripe
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handlePay} className="p-8 md:p-10 flex flex-col">
                <h4 className="font-display text-2xl mb-1">Your Details</h4>
                <p className="text-stone text-sm mb-6">We'll confirm your consultation slot by email.</p>

                <label className="text-[11px] tracking-widest uppercase text-stone mb-1">Full Name</label>
                <input
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Ananya Mehta"
                  className="mb-4 border-b border-charcoal/20 focus:border-gold outline-none py-2.5 bg-transparent transition-colors"
                />

                <label className="text-[11px] tracking-widest uppercase text-stone mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@email.com"
                  className="mb-4 border-b border-charcoal/20 focus:border-gold outline-none py-2.5 bg-transparent transition-colors"
                />

                <label className="text-[11px] tracking-widest uppercase text-stone mb-1">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="+91 98765 43210"
                  className="mb-6 border-b border-charcoal/20 focus:border-gold outline-none py-2.5 bg-transparent transition-colors"
                />

                <div className="flex items-center justify-between mb-6 py-4 border-t border-b border-charcoal/10">
                  <span className="text-sm text-stone">Amount due today</span>
                  <span className="font-display text-2xl">{pkg.display}</span>
                </div>

                {status === 'error' && (
                  <div className="mb-4 flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-200 p-3">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    {errorMsg}
                  </div>
                )}

                {status === 'notConfigured' && (
                  <div className="mb-4 flex items-start gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 p-3">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>
                      Payments aren't switched on for this demo yet — add a{' '}
                      <code className="font-mono text-xs">STRIPE_SECRET_KEY</code> in your Vercel project settings
                      to enable live checkout. In the meantime, email{' '}
                      <a href="mailto:studio@lumiere.example" className="underline">
                        studio@lumiere.example
                      </a>{' '}
                      to book.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-charcoal text-ivory py-4 text-[12px] tracking-[0.25em] uppercase hover:bg-gold transition-colors duration-400 disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Redirecting to secure checkout…
                    </>
                  ) : (
                    `Pay ${pkg.display} & Reserve`
                  )}
                </button>
                <p className="text-[11px] text-stone text-center mt-3">
                  You'll be redirected to Stripe's secure payment page.
                </p>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
