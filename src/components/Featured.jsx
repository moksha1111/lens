import useInView from '../hooks/useInView'

const BASE = 'https://images.unsplash.com/photo-'

export default function Featured() {
  const [ref, inView] = useInView()

  return (
    <section className={`flex flex-col md:flex-row fade-up ${inView ? 'visible' : ''}`} ref={ref}>
      {/* Left 60% */}
      <div className="md:w-[60%] relative overflow-hidden" style={{ minHeight: '600px' }}>
        <img
          src={`${BASE}1534528741775-53994a69daeb?w=1200&q=85&fit=crop`}
          alt="Shadows & Silhouettes"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="absolute bottom-10 left-10 z-10">
          <p className="font-body text-[0.6rem] tracking-[0.4em] uppercase text-gold mb-3">Series I</p>
          <h2 className="font-display text-white font-light leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Neon &amp;<br />Shadows
          </h2>
        </div>
      </div>

      {/* Right 40% */}
      <div className="md:w-[40%] relative overflow-hidden bg-charcoal" style={{ minHeight: '400px' }}>
        <img
          src={`${BASE}1464822759023-fed622ff2c3b?w=900&q=85&fit=crop`}
          alt="The Open Valley"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />
        <div className="absolute top-10 right-10 z-10 text-right">
          <p className="font-body text-[0.6rem] tracking-[0.4em] uppercase text-gold mb-3">Series II</p>
          <h2 className="font-display text-white font-light leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.75rem)' }}>
            Open<br />Valley
          </h2>
        </div>
      </div>
    </section>
  )
}
