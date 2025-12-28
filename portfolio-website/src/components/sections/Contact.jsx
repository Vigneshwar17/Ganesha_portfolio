import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'

// Import the contact image - add the image file to src/assets/profile/contact-image.jpg (or .png)
// Uncomment and update the import path once you add the image file:
import contactImage from '../../assets/profile/contact-image.png'
// If the image has a different extension, update the import above

const Contact = ({ id }) => {
  const formRef = useRef()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields')
      return
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      // Simulated success - replace with actual EmailJS integration
      setTimeout(() => {
        setIsLoading(false)
        setIsSuccess(true)
        setFormData({ name: '', email: '', message: '' })

        setTimeout(() => {
          setIsSuccess(false)
        }, 3000)
      }, 1500)
    } catch (err) {
      setIsLoading(false)
      setError('Failed to send message. Please try again.')
    }
  }

  return (
    <section
      id={id}
      className="relative py-20 md:py-32 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Two-Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-start">
          {/* Left Column - Contact Form */}
          <div className="w-full">
            <h3 className="font-franklin text-header text-3xl md:text-4xl lg:text-5xl text-cyan mb-8">
              Message Me
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary font-franklin text-body focus:outline-none focus:border-cyan focus:bg-white/10 transition-all"
                  required
                />
              </div>

              {/* Email Input */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary font-franklin text-body focus:outline-none focus:border-cyan focus:bg-white/10 transition-all"
                  required
                />
              </div>

              {/* Message Textarea */}
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary font-franklin text-body focus:outline-none focus:border-cyan focus:bg-white/10 transition-all resize-none"
                  required
                />
              </div>

              {/* Error Message */}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 font-franklin text-body text-sm"
                >
                  {error}
                </motion.p>
              )}

              {/* Success Message */}
              {isSuccess && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-cyan font-franklin text-body text-sm"
                >
                  Message sent successfully!
                </motion.p>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: isLoading ? 1 : 1.05 }}
                whileTap={{ scale: isLoading ? 1 : 0.95 }}
                className="font-franklin text-header text-base md:text-lg px-8 py-3 bg-cyan text-black rounded-full font-bold w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          </div>

          {/* Right Column - Profile Section */}
          <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-8">
            {/* Profile Info - Left side of image */}
            <div className="text-center md:text-left order-2 md:order-1">
              <h2 className="font-franklin text-header text-4xl md:text-5xl mb-2">
                <span className="text-white">RAM</span>{' '}
                <span className="text-white">GANESH</span>
              </h2>
              <p className="font-franklin text-body text-lg md:text-xl text-cyan mb-4">
                Creative designer
              </p>
              <p className="font-franklin text-body text-base text-text-secondary uppercase mb-6">
                AYYAPAKKAM , CHENNAI, TAMIL NADU, INDIA
              </p>

              {/* Contact Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <motion.a
                  href="mailto:hello@gannidesigns.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-franklin text-header text-base md:text-lg px-8 py-3 bg-cyan text-black rounded-full font-bold text-center"
                >
                  CONTACT ME
                </motion.a>
                <motion.a
                  href="mailto:hello@gannidesigns.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-franklin text-header text-base md:text-lg px-8 py-3 border-2 border-cyan text-cyan bg-transparent rounded-full font-bold text-center hover:bg-cyan/10 transition-colors"
                >
                  MAIL ME
                </motion.a>
              </div>
            </div>

            {/* Profile Image - Right side, no background */}
            <div className="relative order-1 md:order-2">
              {contactImage ? (
                <img
                  src={contactImage}
                  alt="Ramganesh"
                  className="w-32 h-auto md:w-40 lg:w-48 object-contain"
                  onError={(e) => {
                    console.error('Failed to load contact image')
                    e.target.style.display = 'none'
                  }}
                />
              ) : (
                <div className="text-text-secondary font-franklin text-body text-sm">
                  Add contact-image.jpg to src/assets/profile/
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
