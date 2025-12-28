import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, ScrollTrigger } from '../../utils/gsapSetup'

// Import logo images
import logo1 from '../../assets/portfolio/logo/image1.jpg'
import logo2 from '../../assets/portfolio/logo/image2.jpg'
import logo3 from '../../assets/portfolio/logo/image3.jpg'
import logo4 from '../../assets/portfolio/logo/image4.jpg'
import logo5 from '../../assets/portfolio/logo/image5.jpg'

// Import poster images
import poster1 from '../../assets/portfolio/poster/image1.jpg'
import poster2 from '../../assets/portfolio/poster/image2.jpg'
import poster3 from '../../assets/portfolio/poster/image3.jpg'
import poster4 from '../../assets/portfolio/poster/image4.jpg'
import poster5 from '../../assets/portfolio/poster/image5.jpg'

// Import creative artwork images
import creative1 from '../../assets/portfolio/creative-artwork/image1.jpg'
import creative2 from '../../assets/portfolio/creative-artwork/image2.jpg'
import creative3 from '../../assets/portfolio/creative-artwork/image3.jpg'
import creative4 from '../../assets/portfolio/creative-artwork/image4.jpg'
import creative5 from '../../assets/portfolio/creative-artwork/image5.jpg'

const Portfolio = ({ id }) => {
  const titleRef = useRef(null)
  const logoScrollRef = useRef(null)
  const posterScrollRef = useRef(null)
  const creativeScrollRef = useRef(null)

  // Portfolio categories with images
  const categories = [
    {
      name: 'Logo design',
      subtitle: 'Explore my work in Eagle designs →',
      textPosition: 'left', // Text on left, images scroll from right to left
      images: [logo1, logo2, logo3, logo4, logo5],
    },
    {
      name: 'Poster & Visual design',
      subtitle: '← Explore my work in visual designs',
      textPosition: 'right', // Text on right, images scroll from left to right
      images: [poster1, poster2, poster3, poster4, poster5],
    },
    {
      name: 'Creative Artwork & Edits',
      subtitle: 'Explore my work in Creative art →',
      textPosition: 'left', // Text on left, images scroll from right to left
      images: [creative1, creative2, creative3, creative4, creative5],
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

    // Logo Design - Right to Left (towards text on left) - Faster speed
    if (logoScrollRef.current) {
      gsap.to(logoScrollRef.current, {
        x: '-50%',
        duration: 20,
        ease: 'none',
        repeat: -1,
      })
    }

    // Poster & Visual Design - Left to Right (towards text on right) - Faster speed
    if (posterScrollRef.current) {
      gsap.set(posterScrollRef.current, { x: '0%' })
      gsap.to(posterScrollRef.current, {
        x: '50%',
        duration: 20,
        ease: 'none',
        repeat: -1,
      })
    }

    // Creative Artwork - Right to Left (towards text on left) - Faster speed
    if (creativeScrollRef.current) {
      gsap.to(creativeScrollRef.current, {
        x: '-50%',
        duration: 20,
        ease: 'none',
        repeat: -1,
      })
    }
  }, [])

  const getScrollRef = (index) => {
    if (index === 0) return logoScrollRef
    if (index === 1) return posterScrollRef
    return creativeScrollRef
  }

  return (
    <section
      id={id}
      className="relative py-20 md:py-32 px-6 md:px-12 overflow-visible"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="font-franklin text-header text-4xl md:text-6xl lg:text-7xl text-cyan mb-20 uppercase"
        >
          SELECTED PUBLIC WORKS
        </h2>

        <div className="space-y-32">
          {categories.map((category, catIndex) => {
            const scrollRef = getScrollRef(catIndex)
            const isTextLeft = category.textPosition === 'left'

            return (
              <div
                key={catIndex}
                className={`flex ${isTextLeft ? 'flex-row' : 'flex-row-reverse'
                  } items-center gap-8 md:gap-16 relative`}
              >
                {/* Text Section */}
                <div className="w-full md:w-1/3 relative z-20 pointer-events-none">
                  <h3
                    className="font-franklin text-header text-3xl md:text-5xl lg:text-6xl mb-4 text-white relative"
                  >
                    {category.name}
                    {/* Blue glow effect for Poster section */}
                    {catIndex === 1 && (
                      <div
                        className="absolute -z-10 -inset-4 opacity-30 blur-3xl"
                        style={{
                          background: 'radial-gradient(circle, rgba(0, 217, 255, 0.6) 0%, transparent 70%)',
                        }}
                      />
                    )}
                  </h3>
                  <p className="font-franklin text-body text-sm md:text-base text-cyan italic">
                    {category.subtitle}
                  </p>
                </div>

                {/* Scrolling Images Section */}
                <div
                  className="flex-1 relative overflow-visible py-12 group/container z-10"
                  style={{
                    WebkitMaskImage: isTextLeft
                      ? 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)'
                      : 'linear-gradient(to left, transparent 0%, black 5%, black 95%, transparent 100%)',
                    maskImage: isTextLeft
                      ? 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)'
                      : 'linear-gradient(to left, transparent 0%, black 5%, black 95%, transparent 100%)',
                  }}
                >
                  <div
                    ref={scrollRef}
                    className="flex will-change-transform"
                    style={{ overflow: 'visible' }}
                  >
                    {/* Duplicate images for seamless infinite loop */}
                    {[...category.images, ...category.images].map(
                      (image, imgIndex) => (
                        <motion.div
                          key={imgIndex}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: '-100px' }}
                          transition={{
                            duration: 0.6,
                            delay: (imgIndex % category.images.length) * 0.05,
                          }}
                          whileHover={{
                            scale: 1.08,
                            y: -10,
                            zIndex: 50,
                            transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
                          }}
                          className="relative overflow-hidden rounded-lg flex-shrink-0 bg-white/5 cursor-pointer group"
                          style={{
                            width: '320px',
                            height: '420px',
                            marginLeft: imgIndex === 0 ? '0' : '24px',
                          }}
                        >
                          <div className="relative w-full h-full overflow-hidden rounded-lg">
                            <motion.img
                              src={image}
                              alt={`${category.name} ${(imgIndex % category.images.length) + 1
                                }`}
                              className="w-full h-full object-cover rounded-lg"
                              draggable={false}
                              onError={(e) => {
                                console.error('Failed to load portfolio image:', image)
                                e.target.style.display = 'none'
                              }}
                            />
                          </div>
                          {/* Subtle premium glow effect on hover */}
                          <div
                            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{
                              boxShadow: '0 10px 40px rgba(0, 217, 255, 0.3), 0 0 20px rgba(0, 217, 255, 0.2)',
                            }}
                          />
                        </motion.div>
                      )
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Portfolio