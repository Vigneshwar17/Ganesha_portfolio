const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative px-6 md:px-12 py-8" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="font-franklin text-body text-xs md:text-sm text-text-secondary">
            © {currentYear} GANNI DESIGNS
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-franklin text-body text-xs md:text-sm text-text-secondary hover:text-cyan transition-colors uppercase"
            >
              INSTAGRAM
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-franklin text-body text-xs md:text-sm text-text-secondary hover:text-cyan transition-colors uppercase"
            >
              LINKEDIN
            </a>
            <a
              href="https://behance.net"
              target="_blank"
              rel="noopener noreferrer"
              className="font-franklin text-body text-xs md:text-sm text-text-secondary hover:text-cyan transition-colors uppercase"
            >
              BEHANCE
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
