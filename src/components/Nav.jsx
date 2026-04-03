import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Nav.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    document.body.style.overflow = ''
  }, [location])

  const toggleMenu = () => {
    setOpen(o => {
      document.body.style.overflow = !o ? 'hidden' : ''
      return !o
    })
  }

  const links = [
    { to: '/', label: 'Home' },
    { to: '/water-festival', label: 'Water Festival 2026' },
    { to: '/archive', label: 'Archive' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact', cta: true },
  ]

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <Link to="/" className="nav-logo">
        <img src="/Logo.svg" alt="Lifetide" className="nav-logo-img" />
      </Link>

      <div className="nav-links desktop">
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`nav-link ${l.cta ? 'nav-link--cta' : ''} ${location.pathname === l.to ? 'nav-link--active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <button className="hamburger" onClick={toggleMenu} aria-label="Menu">
        <span className={open ? 'open' : ''} />
        <span className={open ? 'open' : ''} />
        <span className={open ? 'open' : ''} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 + 0.05 }}
              >
                <Link to={l.to} className="mobile-link">{l.label}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
