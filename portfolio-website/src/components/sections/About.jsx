import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../utils/gsapSetup'

// Import the image - add it to src/assets/profile/about-image.jpg
// Once you add the image file, uncomment the line below and remove the null assignment:
import aboutImage from '../../assets/profile/ganesha-about.png'
// const aboutImage = null // Change to import statement once image is added

const About = ({ id }) => {
  const headingRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    // Title animation - each letter pops in with fade effect (same as Portfolio)
    if (headingRef.current) {
      const text = headingRef.current.textContent
      const chars = text.split('')
      headingRef.current.textContent = ''

      chars.forEach((char, index) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(20px)'
        headingRef.current.appendChild(span)

        gsap.to(span, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        })
      })
    }

    // Text and image animations
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: textRef.current,
        start: 'top 85%',
        end: 'top 60%',
      },
    })

    timeline
      .fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.4'
      )
      .fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.8 },
        '-=0.4'
      )
  }, [])

  return (
    <section
      id={id}
      className="relative min-h-screen py-20 md:py-32 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* About Title - Positioned at top left */}
        <div className="mb-12 md:mb-16">
          <h2
            ref={headingRef}
            className="font-franklin text-header text-4xl md:text-6xl lg:text-7xl text-cyan uppercase"
          >
            ABOUT ME
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-start">
          {/* Left - Image with Cyan Border */}
          <div
            ref={imageRef}
            className="relative aspect-square md:aspect-[3/4]"
          >
            {aboutImage ? (
              <img
                src={aboutImage}
                alt="Ramganesh - Graphic Designer"
                className="w-full h-full object-contain"
                onError={(e) => {
                  console.error('Failed to load about image')
                  e.target.style.display = 'none'
                  const placeholder = document.createElement('div')
                  placeholder.className = 'absolute inset-0 bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center'
                  placeholder.innerHTML = '<span class="font-franklin text-header text-2xl md:text-3xl text-white/30">Image Placeholder</span>'
                  e.target.parentElement.appendChild(placeholder)
                }}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center">
                <span className="font-franklin text-header text-2xl md:text-3xl text-white/30">
                  Image Placeholder
                </span>
              </div>
            )}
          </div>

          {/* Right - Text Content */}
          <div className="pt-8 md:pt-12 lg:pt-16">
            <div ref={textRef} className="space-y-6 w-full">
              <p className="font-franklin text-body text-base md:text-lg text-white leading-relaxed text-center md:text-left">
                I'm a graphic designer passionate about creating visuals that blend storytelling, culture, and emotion. My work moves between two worlds — the bold, cinematic energy of gaming and photo manipulation, and the refined, conceptual depth of cultural and poster design.
              </p>

              <p className="font-franklin text-body text-base md:text-lg text-white leading-relaxed text-center md:text-left">
                I believe design is more than decoration — it's storytelling through visuals. My goal is to keep growing as a designer who can translate imagination into impactful, meaningful design experiences.
              </p>

              <p className="font-franklin text-header text-lg md:text-xl text-cyan italic mt-8 text-center md:text-left">
                — Ramganesh
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
