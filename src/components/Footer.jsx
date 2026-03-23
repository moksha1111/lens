const socials = ['Instagram', 'Behance', 'Twitter', 'LinkedIn']

export default function Footer() {
  return (
    <footer className="border-t border-ash dark:border-graphite bg-ivory dark:bg-obsidian transition-colors duration-300 py-14 px-6">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <p className="font-display text-5xl tracking-[0.4em] text-gold">LENS</p>
        <div className="flex flex-wrap justify-center gap-8">
          {socials.map(s => (
            <a key={s} href="#"
               className="font-body text-[0.6rem] tracking-[0.25em] uppercase text-muted-light dark:text-muted-dark hover:text-gold dark:hover:text-gold transition-colors duration-300">
              {s}
            </a>
          ))}
        </div>
        <div className="gold-rule w-24" />
        <p className="font-body text-xs text-muted-light dark:text-muted-dark">
          © 2026 Adrian Morrow. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
