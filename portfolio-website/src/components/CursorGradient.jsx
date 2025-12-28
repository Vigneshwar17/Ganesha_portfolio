import { useEffect, useRef } from 'react'

const CursorGradient = () => {
  const gradientRef = useRef(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const gradientPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Smooth lerp animation
    const animateGradient = () => {
      const lerp = (start, end, factor) => start + (end - start) * factor

      gradientPos.current.x = lerp(gradientPos.current.x, mousePos.current.x, 0.1)
      gradientPos.current.y = lerp(gradientPos.current.y, mousePos.current.y, 0.1)

      if (gradientRef.current) {
        gradientRef.current.style.transform = `translate(${gradientPos.current.x}px, ${gradientPos.current.y}px)`
      }

      requestAnimationFrame(animateGradient)
    }

    animateGradient()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div
      ref={gradientRef}
      className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 z-0"
      style={{
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(0, 217, 255, 0.15) 0%, rgba(0, 217, 255, 0.05) 40%, transparent 70%)',
        filter: 'blur(40px)',
      }}
    />
  )
}

export default CursorGradient
