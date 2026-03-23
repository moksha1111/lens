import useInView from '../hooks/useInView'

const services = [
  {
    name: 'Portrait Sessions',
    desc: 'One-on-one sessions in studio or on location. From personal portraits to executive headshots — every frame tells a story.',
    price: 'From $800',
    icon: (
      <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
      </svg>
    ),
  },
  {
    name: 'Editorial Work',
    desc: 'Magazine covers, fashion editorials, and creative campaigns. Collaborating with art directors to realise bold visions.',
    price: 'From $2,400',
    icon: (
      <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3"/>
        <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"/>
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>
      </svg>
    ),
  },
  {
    name: 'Commercial Projects',
    desc: 'Brand campaigns, product photography, and corporate storytelling. Delivering visuals that move markets.',
    price: 'From $4,000',
    icon: (
      <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
]

export default function Services() {
  const [headRef, headIn] = useInView()

  return (
    <section id="services" className="py-24 px-6 bg-ivory dark:bg-obsidian transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className={`mb-14 fade-up ${headIn ? 'visible' : ''}`}>
          <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-gold mb-3">What I Offer</p>
          <h2 className="font-display font-light text-ink-light dark:text-ink-dark"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}>
            Services
          </h2>
          <div className="gold-rule w-16 mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const [ref, inView] = useInView()
            return (
              <div key={s.name} ref={ref}
                   className={`fade-up ${inView ? 'visible' : ''} bg-linen dark:bg-graphite border border-ash dark:border-graphite p-8 hover:border-gold dark:hover:border-gold transition-colors duration-300`}
                   style={{ transitionDelay: `${i * 120}ms` }}>
                {s.icon}
                <h3 className="font-display text-xl text-ink-light dark:text-ink-dark font-medium mt-5 mb-3">{s.name}</h3>
                <p className="font-body text-sm text-muted-light dark:text-muted-dark leading-relaxed mb-6">{s.desc}</p>
                <p className="font-body text-[0.65rem] tracking-[0.25em] uppercase text-gold">{s.price}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
