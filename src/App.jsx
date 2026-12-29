import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import { About, Skills, Projects, Education, Certificates } from './components/Sections.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    // scroll animations
    const seen = new IntersectionObserver(
      (items) => items.forEach((i) => i.isIntersecting && i.target.classList.add('show')),
      { threshold: 0.05 }
    )
    document.querySelectorAll('.reveal').forEach((el) => seen.observe(el))

    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { seen.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <>
      <Navbar />
    <main className="mx-auto max-w-3xl px-6 md:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <footer className="py-8 text-center text-sm">© {new Date().getFullYear()} Tanu Chauhan</footer>
      {showTop && (
        <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })} className="btn fixed right-4 bottom-4 px-4">↑</button>
      )}
    </>
  )
}
