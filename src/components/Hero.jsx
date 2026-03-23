export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-ivory dark:bg-obsidian transition-colors duration-300 overflow-hidden">
      <div className="hero-gradient absolute inset-0 pointer-events-none" />

      {/* Faint grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
           style={{
             backgroundImage: 'linear-gradient(#C8A96E 1px, transparent 1px), linear-gradient(90deg, #C8A96E 1px, transparent 1px)',
             backgroundSize: '80px 80px'
           }} />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="font-body text-[0.65rem] tracking-[0.5em] uppercase text-gold mb-8">
          Adrian Morrow
        </p>
        <h1 className="font-display font-light text-ink-light dark:text-ink-dark leading-[0.92] mb-8"
            style={{ fontSize: 'clamp(4rem, 10vw, 9.5rem)', letterSpacing: '-0.02em' }}>
          The Art<br /><em>of Light</em>
        </h1>
        <div className="gold-rule w-20 mx-auto my-8" />
        <p className="font-body text-xs tracking-[0.25em] uppercase text-muted-light dark:text-muted-dark mb-12">
          Editorial&nbsp;&nbsp;·&nbsp;&nbsp;Portrait&nbsp;&nbsp;·&nbsp;&nbsp;Landscape
        </p>
        <a href="#work"
           className="inline-flex items-center gap-3 font-body text-[0.65rem] tracking-[0.3em] uppercase text-muted-light dark:text-muted-dark hover:text-gold dark:hover:text-gold transition-colors duration-300">
          <span>View Work</span>
          <svg className="w-8 h-px stroke-current" viewBox="0 0 32 1" fill="none">
            <line x1="0" y1="0.5" x2="32" y2="0.5" strokeWidth="1"/>
          </svg>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-14 bg-gradient-to-b from-transparent via-gold/40 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
