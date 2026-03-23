import { useState, useEffect } from 'react'

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="relative w-9 h-9 rounded-full border border-ash dark:border-graphite flex items-center justify-center overflow-hidden hover:border-gold transition-colors duration-300"
    >
      <span className="theme-icon-sun text-ink-light dark:text-ink-dark">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="2" x2="12" y2="4"/>
          <line x1="12" y1="20" x2="12" y2="22"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="2" y1="12" x2="4" y2="12"/>
          <line x1="20" y1="12" x2="22" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      </span>
      <span className="theme-icon-moon text-ink-light dark:text-ink-dark">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      </span>
    </button>
  )
}

export default function Navbar({ isDark, onToggle }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const navLinks = ['Work', 'About', 'Services', 'Contact']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
      scrolled
        ? 'bg-ivory/90 dark:bg-obsidian/90 backdrop-blur-md border-b border-ash dark:border-graphite py-4'
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-display text-2xl tracking-[0.35em] text-gold">LENS</a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
               className="font-body text-[0.7rem] tracking-[0.18em] uppercase text-muted-light dark:text-muted-dark hover:text-gold dark:hover:text-gold transition-colors duration-300">
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle isDark={isDark} onToggle={onToggle} />
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            <svg className="w-5 h-5 text-ink-light dark:text-ink-dark" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-ivory/98 dark:bg-charcoal/98 backdrop-blur-sm border-t border-ash dark:border-graphite px-6 py-6 flex flex-col gap-5">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`}
               onClick={() => setOpen(false)}
               className="font-body text-sm tracking-[0.15em] uppercase text-muted-light dark:text-muted-dark hover:text-gold transition-colors">
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
