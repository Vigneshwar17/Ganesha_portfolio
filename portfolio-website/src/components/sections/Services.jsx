import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../utils/gsapSetup'

const Services = ({ id }) => {
  const [expandedIndex, setExpandedIndex] = useState(null)
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const itemsRef = useRef([])

  const services = [
    {
      title: 'Brand Identity Design',
      description: 'Creating complete visual systems that define how a brand looks and feels.',
    },
    {
      title: 'Logo Design',
      description: 'Distinct, memorable logos built for long-term brand value.',
    },
    {
      title: 'Poster & Visual Design',
      description: 'High-impact visuals crafted to communicate instantly.',
    },
    {
      title: 'Social Media Creatives',
      description: 'Scroll-stopping designs optimized for digital platforms.',
    },
    {
      title: 'Print Design',
      description: 'Professional designs ready for real-world production.',
    },
    {
      title: 'Creative Artwork & Edits',
      description: 'Stylized visuals inspired by gaming, culture, and storytelling.',
    },
  ]

  useEffect(() => {
    // Title animation - each letter pops in with fade effect (slower)
    if (titleRef.current) {
      const text = titleRef.current.textContent
      const chars = text.split('')
      titleRef.current.textContent = ''

      chars.forEach((char, index) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(20px)'
        titleRef.current.appendChild(span)

        gsap.to(span, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
      })
    }

    // Service items animation - fade in from left to right
    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(
          item,
          {
            clipPath: 'inset(0 100% 0 0)',
            opacity: 0,
          },
          {
            clipPath: 'inset(0 0% 0 0)',
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        )
      }
    })
  }, [])

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative py-20 md:py-32 px-6 md:px-12"
    >
      {/* Title Section */}
      <div className="relative mb-16 md:mb-20">
        <h2
          ref={titleRef}
          className="font-franklin text-header text-3xl md:text-5xl lg:text-6xl text-cyan uppercase"
        >
          SERVICE
        </h2>
      </div>

      <div className="max-w-5xl ml-auto mr-0 space-y-5">
        {services.map((service, index) => (
          <div
            key={index}
            ref={(el) => (itemsRef.current[index] = el)}
            className="border-b border-white/10 pb-6"
          >
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full flex items-center justify-between gap-4 text-left group"
            >
              <h3 className="font-franklin text-header text-lg md:text-xl lg:text-2xl text-white group-hover:text-cyan transition-colors">
                {service.title}
              </h3>
              <motion.div
                animate={{ rotate: expandedIndex === index ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center border-2 border-cyan rounded-md bg-cyan/10 group-hover:bg-cyan/20 transition-colors"
              >
                <span className="text-xl md:text-2xl text-cyan font-bold">
                  +
                </span>
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="font-franklin text-body text-sm md:text-base text-text-secondary pt-6 pb-2">
                    {service.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Bottom Tagline */}
        <p className="font-franklin text-body text-xs md:text-sm text-text-secondary italic pt-12 text-center">
          Every service is crafted with clarity, strategy, and attention to detail—built to elevate your brand.
        </p>
      </div>
    </section>
  )
}

export default Services
