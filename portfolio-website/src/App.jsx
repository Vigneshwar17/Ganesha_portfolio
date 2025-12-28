import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import CursorGradient from './components/CursorGradient'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Home from './components/sections/Home'
import Services from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import ScrollingText from './components/ScrollingText'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    // Initialize Lenis smooth scroll with error handling
    try {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      })

      lenisRef.current = lenis

      function raf(time) {
        if (lenisRef.current) {
          lenisRef.current.raf(time)
          requestAnimationFrame(raf)
        }
      }

      requestAnimationFrame(raf)

      return () => {
        if (lenisRef.current) {
          lenisRef.current.destroy()
          lenisRef.current = null
        }
      }
    } catch (error) {
      console.error('Failed to initialize Lenis smooth scroll:', error)
      // Fallback to native smooth scroll
      document.documentElement.style.scrollBehavior = 'smooth'
      lenisRef.current = null
    }
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      if (lenisRef.current) {
        try {
          lenisRef.current.scrollTo(element, { offset: 0, duration: 1.5 })
        } catch (error) {
          console.error('Lenis scroll error, using fallback:', error)
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } else {
        // Fallback to native smooth scroll
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      setIsSidebarOpen(false)
    }
  }

  return (
    <>
      <CursorGradient />
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10">
        <Home id="home" />
        <Services id="services" />
        <Portfolio id="portfolio" />
        <About id="about" />
        <Contact id="contact" />
        <Footer />
        <ScrollingText />
      </main>
    </>
  )
}

export default App
