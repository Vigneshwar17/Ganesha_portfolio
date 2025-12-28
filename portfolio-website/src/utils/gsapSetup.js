import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger once for the entire application
let isRegistered = false

export const initGSAP = () => {
    if (!isRegistered) {
        try {
            gsap.registerPlugin(ScrollTrigger)
            isRegistered = true
            console.log('GSAP ScrollTrigger registered successfully')
        } catch (error) {
            console.error('Failed to register GSAP ScrollTrigger:', error)
        }
    }
}

// Initialize GSAP on import
initGSAP()

// Export gsap and ScrollTrigger for use in components
export { gsap, ScrollTrigger }




