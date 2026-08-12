import Reveal from './Reveal'

const STEPS = [
  { n: '01', title: 'Consultation', text: 'Share your space and vision. We measure, discuss budget and style in a free 1:1 session.' },
  { n: '02', title: '3D Design', text: 'Receive photorealistic 3D renders of your kitchen or interior before any production begins.' },
  { n: '03', title: 'Crafting', text: 'Your pieces are built in our workshop by master craftsmen using premium materials.' },
  { n: '04', title: 'Installation', text: 'White-glove delivery and installation, completed in days — not weeks.' },
]

export default function Process() {
  return (
    <section className="bg-cream py-28 md:py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-xl mb-16">
          <p className="text-gold text-[12px] tracking-[0.4em] uppercase mb-4">The Process</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">From Vision to Installation</h2>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-[1px] bg-gold/30" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12} className="relative">
              <div className="h-16 w-16 rounded-full bg-ivory border border-gold/40 flex items-center justify-center font-display text-xl text-gold relative z-10">
                {s.n}
              </div>
              <h3 className="font-display text-2xl mt-6 mb-2">{s.title}</h3>
              <p className="text-stone text-sm font-light leading-relaxed">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
