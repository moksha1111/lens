import useInView from '../hooks/useInView'

const accolades = [
  { title: 'World Press Photo Awards', year: '2023' },
  { title: 'National Geographic Featured Contributor', year: '2022' },
  { title: 'TIME — Portrait of the Year', year: '2021' },
]

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="about" className="bg-linen dark:bg-charcoal transition-colors duration-300">
      <div ref={ref} className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 fade-up ${inView ? 'visible' : ''}`}>
        {/* Left: photo */}
        <div className="lg:col-span-2 relative overflow-hidden" style={{ minHeight: '600px' }}>
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85&fit=crop&crop=top"
            alt="Adrian Morrow"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
        </div>

        {/* Right: bio */}
        <div className="lg:col-span-3 flex flex-col justify-center px-10 md:px-16 py-16">
          <p className="font-body text-[0.6rem] tracking-[0.45em] uppercase text-gold mb-4">About the Artist</p>
          <h2 className="font-display font-light text-ink-light dark:text-ink-dark mb-5"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Adrian Morrow
          </h2>
          <div className="gold-rule w-14 mb-8" />

          <p className="font-body text-sm leading-loose text-muted-light dark:text-muted-dark mb-5">
            Based between New York and the Dolomites, Adrian Morrow has spent the last fifteen years chasing light — in the faces of strangers, in vast mountain silences, in the charged air before a concert begins.
          </p>
          <p className="font-body text-sm leading-loose text-muted-light dark:text-muted-dark mb-10">
            His work has appeared in TIME, National Geographic, and Condé Nast Traveler. He believes the best photographs are made in the pause between moments.
          </p>

          <div className="flex flex-col gap-0">
            {accolades.map((a, i) => (
              <div key={i} className="flex items-center justify-between border-b border-ash dark:border-graphite py-4">
                <span className="font-body text-sm text-ink-light dark:text-ink-dark">{a.title}</span>
                <span className="font-body text-xs text-gold ml-4 shrink-0">{a.year}</span>
              </div>
            ))}
          </div>

          <p className="font-display italic text-xl text-gold mt-10 leading-snug">
            "Light is not what I photograph.<br />It is what photographs me."
          </p>
        </div>
      </div>
    </section>
  )
}
