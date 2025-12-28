import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Sidebar = ({ isOpen, onClose, onNavigate }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Service' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-gradient-to-br from-[#0a0a0a] to-[#111111] border-r border-white/10 z-50 overflow-y-auto"
          >
            <div className="p-8">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="mb-12 text-white/60 hover:text-white transition-colors text-2xl"
                aria-label="Close menu"
              >
                ✕
              </button>

              {/* Menu Items */}
              <nav className="space-y-6">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => onNavigate(item.id)}
                    className="block w-full text-left font-franklin text-header text-3xl text-white hover:text-primary transition-colors group"
                  >
                    <span className="inline-block transition-transform group-hover:translate-x-2">
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* Decorative Element */}
              <div className="mt-16 w-20 h-[2px] bg-gradient-to-r from-primary to-transparent" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Sidebar
