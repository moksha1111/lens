import { useState } from 'react'
import useInView from '../hooks/useInView'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [ref, inView] = useInView()

  const update = field => e => setForm(p => ({ ...p, [field]: e.target.value }))

  return (
    <section id="contact" className="flex flex-col md:flex-row min-h-[600px]">
      {/* Left: gold block */}
      <div className="md:w-[45%] bg-gold flex flex-col justify-center px-10 md:px-14 py-20">
        <p className="font-body text-[0.6rem] tracking-[0.45em] uppercase text-obsidian/60 mb-6">Get in Touch</p>
        <h2 className="font-display text-obsidian font-light leading-[0.95] mb-8"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
          Let's make<br />something<br />beautiful.
        </h2>
        <div className="flex flex-col gap-2 font-body text-sm text-obsidian/70">
          <span>hello@adrianmorrow.com</span>
          <span>+1 (212) 555 0148</span>
          <span>New York · Dolomites</span>
        </div>
      </div>

      {/* Right: form */}
      <div ref={ref}
           className={`md:w-[55%] bg-linen dark:bg-graphite flex flex-col justify-center px-10 md:px-14 py-20 fade-up ${inView ? 'visible' : ''} transition-colors duration-300`}>
        {sent ? (
          <div className="text-center">
            <p className="font-display italic text-3xl text-gold mb-3">Thank you.</p>
            <p className="font-body text-sm text-muted-light dark:text-muted-dark">I'll be in touch within 48 hours.</p>
          </div>
        ) : (
          <form className="flex flex-col gap-7"
                onSubmit={e => { e.preventDefault(); if (form.name && form.email) setSent(true) }}>
            <div>
              <label className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-gold block mb-2">Name</label>
              <input type="text" value={form.name} onChange={update('name')} required placeholder="Your name"
                     className="lens-input border-ash dark:border-graphite text-ink-light dark:text-ink-dark placeholder:text-muted-light dark:placeholder:text-muted-dark focus:border-gold" />
            </div>
            <div>
              <label className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-gold block mb-2">Email</label>
              <input type="email" value={form.email} onChange={update('email')} required placeholder="your@email.com"
                     className="lens-input border-ash dark:border-graphite text-ink-light dark:text-ink-dark placeholder:text-muted-light dark:placeholder:text-muted-dark focus:border-gold" />
            </div>
            <div>
              <label className="font-body text-[0.6rem] tracking-[0.3em] uppercase text-gold block mb-2">Message</label>
              <textarea rows={5} value={form.message} onChange={update('message')} placeholder="Tell me about your project..."
                        className="lens-input border-ash dark:border-graphite text-ink-light dark:text-ink-dark placeholder:text-muted-light dark:placeholder:text-muted-dark focus:border-gold resize-none" />
            </div>
            <button type="submit"
                    className="w-full bg-gold text-obsidian font-body text-[0.7rem] tracking-[0.3em] uppercase py-4 hover:bg-gold/80 transition-colors duration-300 mt-2">
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
