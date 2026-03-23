import useInView from '../hooks/useInView'

const reviews = [
  {
    quote: "Adrian's eye for light is unlike anything I've seen in fifteen years of editorial work. Every frame is a finished thought.",
    name: 'Sofia Reyes',
    role: 'Art Director, Condé Nast',
  },
  {
    quote: "The portrait session was three hours that changed how I see myself. I didn't expect a photograph to do that.",
    name: 'James Whitmore',
    role: 'Musician — Portrait Session',
  },
  {
    quote: "Every frame from our campaign was gallery-worthy. Delivered on brief and then went ten miles beyond it.",
    name: 'Priya Narayan',
    role: 'Marketing Director — Commercial',
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section className="py-24 px-6 bg-linen dark:bg-charcoal transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className={`grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ash dark:divide-graphite fade-up ${inView ? 'visible' : ''}`}
             ref={ref}>
          {reviews.map((r, i) => (
            <div key={i} className="px-8 py-10" style={{ transitionDelay: `${i * 100}ms` }}>
              <p className="font-display text-5xl text-gold opacity-40 leading-none mb-4 select-none">"</p>
              <p className="font-display italic text-lg leading-relaxed text-ink-light dark:text-ink-dark mb-6">
                {r.quote}
              </p>
              <div className="gold-rule w-8 mb-4" />
              <p className="font-body text-sm font-medium text-ink-light dark:text-ink-dark">{r.name}</p>
              <p className="font-body text-[0.65rem] tracking-[0.15em] uppercase text-muted-light dark:text-muted-dark mt-1">{r.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
