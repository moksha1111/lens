import useTheme from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Featured from './components/Featured'
import About from './components/About'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { isDark, toggle } = useTheme()

  return (
    <div className="bg-ivory dark:bg-obsidian text-ink-light dark:text-ink-dark transition-colors duration-300">
      <Navbar isDark={isDark} onToggle={toggle} />
      <Hero />
      <Gallery />
      <Featured />
      <About />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}
