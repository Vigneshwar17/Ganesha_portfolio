import { useEffect, useRef } from 'react'
import { gsap } from '../utils/gsapSetup'

const ScrollingText = () => {
  const scrollingTextRef = useRef(null)

  useEffect(() => {
    // Horizontal scrolling text animation
    if (scrollingTextRef.current) {
      gsap.to(scrollingTextRef.current, {
        x: '-50%',
        duration: 30,
        ease: 'none',
        repeat: -1,
      })
    }
  }, [])

  return (
    <div 
      className="relative w-full overflow-hidden py-8 md:py-12" 
      style={{ 
        backgroundColor: 'var(--bg-primary)'
      }}
    >
      {/* Scrolling Text Container with fade edges - no background, only text */}
      <div
        className="relative"
        style={{
          background: 'none !important',
          backgroundColor: 'transparent !important',
          backgroundImage: 'none !important',
          maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        <div
          ref={scrollingTextRef}
          className="flex whitespace-nowrap will-change-transform"
          style={{ width: 'fit-content' }}
        >
          {/* Duplicate text for seamless loop */}
          {[...Array(4)].map((_, index) => (
            <div key={index} className="flex items-center">
              <h2 className="font-franklin text-header text-6xl md:text-8xl lg:text-9xl xl:text-[12rem] text-cyan uppercase tracking-tight mx-8 md:mx-12">
                Ganni Designs
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ScrollingText

