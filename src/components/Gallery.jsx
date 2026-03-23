import useInView from '../hooks/useInView'

const BASE = 'https://images.unsplash.com/photo-'
const Q = '?w=800&q=80&fit=crop'

const photos = [
  { id: '1506794778202-cad84cf45f1d', title: 'Studio Portrait',   category: 'Portrait',   ratio: 'aspect-[2/3]' },
  { id: '1469474968028-56623f02e42e', title: 'Mountain Light',    category: 'Landscape',  ratio: 'aspect-[3/2]' },
  { id: '1503249023995-51b0f3778ccf', title: 'Urban Smoke',       category: 'Editorial',  ratio: 'aspect-[2/3]' },
  { id: '1508214751196-bcfd4ca60f91', title: 'Golden Hour',       category: 'Portrait',   ratio: 'aspect-[3/4]' },
  { id: '1519681393784-d120267933ba', title: 'Milky Way',         category: 'Landscape',  ratio: 'aspect-[3/2]' },
  { id: '1507003211169-0a1dd7228f2d', title: 'Marble Study',      category: 'Portrait',   ratio: 'aspect-[2/3]' },
  { id: '1426604966848-d7adac402bff', title: 'Valley Floor',      category: 'Landscape',  ratio: 'aspect-[3/2]' },
  { id: '1493225457124-a3eb161ffa5f', title: 'Stage Light',       category: 'Editorial',  ratio: 'aspect-[2/3]' },
  { id: '1477959858617-67f85cf4f1df', title: 'City Above',        category: 'Architecture','ratio': 'aspect-[3/2]' },
  { id: '1494790108377-be9c29b29330', title: 'Crimson Joy',       category: 'Portrait',   ratio: 'aspect-[3/4]' },
  { id: '1519085360753-af0119f7cbe7', title: 'The Suit',          category: 'Portrait',   ratio: 'aspect-[2/3]' },
  { id: '1529626455594-4ff0802cfb7e', title: 'Urban Gaze',        category: 'Editorial',  ratio: 'aspect-[3/4]' },
]

function GalleryCard({ photo, delay }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref}
         className={`fade-up ${inView ? 'visible' : ''} break-inside-avoid mb-4`}
         style={{ transitionDelay: `${delay}ms` }}>
      <div className="gallery-card relative overflow-hidden cursor-pointer group">
        <div className={`${photo.ratio} overflow-hidden`}>
          <img
            src={`${BASE}${photo.id}${Q}`}
            alt={photo.title}
            className="card-img w-full h-full object-cover"
          />
        </div>
        <div className="card-overlay absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-5">
          <span className="inline-block font-body text-[0.55rem] tracking-[0.3em] uppercase text-gold border border-gold/40 px-2 py-0.5 mb-2 w-fit">
            {photo.category}
          </span>
          <p className="font-display text-white text-lg font-light">{photo.title}</p>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [headRef, headIn] = useInView()

  return (
    <section id="work" className="py-24 px-6 bg-ivory dark:bg-obsidian transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div ref={headRef} className={`mb-14 fade-up ${headIn ? 'visible' : ''}`}>
          <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-gold mb-3">Portfolio</p>
          <h2 className="font-display font-light text-ink-light dark:text-ink-dark"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}>
            Selected Work
          </h2>
          <div className="gold-rule w-16 mt-5" />
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {photos.map((photo, i) => (
            <GalleryCard key={photo.id} photo={photo} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
