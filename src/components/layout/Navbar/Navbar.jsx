import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../../common'
import { navLinks, personal } from '../../../utils/resumeData'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo" aria-label="Go to top">
          CM<span className="navbar__logo-dot">.</span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <Button variant="primary" href={personal.resumeFile} ariaLabel="Download resume">
            Download Resume
          </Button>
        </div>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <motion.nav
          className="navbar__mobile"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="navbar__mobile-link" onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <Button variant="primary" href={personal.resumeFile} ariaLabel="Download resume">
            Download Resume
          </Button>
        </motion.nav>
      )}
    </header>
  )
}
