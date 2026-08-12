const ITEMS = [
  'Bespoke Modular Kitchens',
  'Italian Hardware',
  'Solid Wood Craftsmanship',
  'Free Design Consultation',
  '10-Year Warranty',
  'Pan-India Installation',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="relative bg-charcoal py-5 overflow-hidden border-y border-gold/30">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((item, i) => (
          <div key={i} className="flex items-center mx-6">
            <span className="font-display text-lg md:text-xl text-ivory/90 tracking-wide">{item}</span>
            <span className="mx-6 text-gold text-lg">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
