import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from '../../utils/gsapSetup'

const Home = ({ id }) => {
  const headlineRef = useRef(null)
  const subtextRef = useRef(null)
  const ctaRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

    timeline
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2 }
      )
      .fromTo(
        subtextRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1 },
        '-=0.8'
      )
  }, [])

  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden"
    >
      {/* Bottom Glow Effect */}
      <div
        ref={glowRef}
        className="absolute bottom-0 left-0 right-0 h-40 md:h-60"
        style={{
          background: 'radial-gradient(ellipse at bottom, rgba(0, 217, 255, 0.3) 0%, rgba(0, 217, 255, 0.1) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h1
          ref={headlineRef}
          className="font-franklin text-header text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-8xl 2xl:text-9xl leading-tight mb-6 md:mb-8 text-cyan"
        >
          DESIGNING IDEAS &<br />
          DEFINING BRANDS
        </h1>


        <p
          ref={subtextRef}
          className="font-franklin text-body text-sm md:text-base lg:text-lg text-white max-w-3xl mx-auto mb-10 md:mb-12"
        >
          We build intentional, bold, and timeless visual identities for modern brands.
        </p>

        <motion.button
          ref={ctaRef}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="relative font-franklin text-header text-base md:text-lg px-8 md:px-12 py-3 md:py-4 bg-cyan text-black rounded-full overflow-hidden group font-bold"
        >
          <span className="relative z-10">➜ LET'S CREATE</span>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-light to-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </div>
    </section>
  )
}

export default Home
