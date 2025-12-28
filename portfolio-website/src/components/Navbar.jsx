import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ganniFull from '../assets/logos/ganni-full.png'

const Navbar = ({ onMenuClick }) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 md:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex flex-col items-start gap-1 group"
          >
            <div className="flex items-center gap-3">
              <img
                src={ganniFull}
                alt="Ganni Designs"
                className="h-8 md:h-10 object-contain group-hover:scale-110 transition-transform"
                onError={(e) => {
                  console.error('Failed to load logo image:', ganniFull)
                  e.target.style.display = 'none'
                }}
              />
              <span className="font-franklin text-header text-lg md:text-xl tracking-wider">
                <span className="text-white">GANNI</span>{' '}
                <span className="text-cyan">DESIGNS</span>
              </span>
            </div>
            <p className="font-franklin text-body text-xs md:text-sm text-text-secondary ml-11 md:ml-12">
              Designing Ideas, Defining Brands
            </p>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <button
              onClick={() => scrollToSection('services')}
              className="font-franklin text-body text-sm lg:text-base text-white hover:text-cyan transition-colors uppercase tracking-wide"
            >
              SERVICE
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="font-franklin text-body text-sm lg:text-base text-white hover:text-cyan transition-colors uppercase tracking-wide"
            >
              PORTFOLIO
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="font-franklin text-body text-sm lg:text-base text-white hover:text-cyan transition-colors uppercase tracking-wide"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="font-franklin text-body text-sm lg:text-base text-white hover:text-cyan transition-colors uppercase tracking-wide px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15"
            >
              CONTACT
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={onMenuClick}
            className="md:hidden flex flex-col gap-[6px] w-10 h-10 items-center justify-center hover:opacity-70 transition-opacity"
            aria-label="Open menu"
          >
            <span className="w-7 h-[2px] bg-white transition-all" />
            <span className="w-7 h-[2px] bg-white transition-all" />
            <span className="w-7 h-[2px] bg-white transition-all" />
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
