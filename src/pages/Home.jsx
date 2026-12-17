import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useRef, useState } from 'react'
import FeaturedProjects from '../components/FeaturedProjects.jsx'
import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import HeroSection from '../components/HeroSection.jsx'
import SplitMenu from '../components/SplitMenu.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    function tick(time) {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenisRef.current?.start()
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div id="top" className="app-shell">
      <SplitMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
      />
      <main>
        <HeroSection />
        <FeaturedProjects />
      </main>
      <Footer />
    </div>
  )
}
