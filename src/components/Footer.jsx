import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/footerlogo.svg" alt="Lifetide" className="footer-logo" />
          <p className="footer-tagline">
            A collective for water sustainability,<br />justice and harmony.
          </p>
        </div>

        <div className="footer-nav">
          <h4>Navigate</h4>
          <Link to="/">Home</Link>
          <Link to="/water-festival">Water Festival 2026</Link>
          <Link to="/archive">Archive</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-nav">
          <h4>Water Festival 2026</h4>
          <Link to="/water-festival#chapter1">Chapter 1 — Whose Lake Is It?</Link>
          <Link to="/water-festival#chapter2">Chapter 2 — Nature-Based Systems</Link>
          <Link to="/water-festival#chapter3">Chapter 3 — Embodying Water</Link>
          <Link to="/water-festival#chapter4">Chapter 4 — Water, In Motion</Link>
        </div>

        <div className="footer-nav">
          <h4>Connect</h4>
          <a href="mailto:team.lifetide@gmail.com" style={{ marginBottom: '1.25rem' }}>team.lifetide@gmail.com</a>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <a href="https://www.instagram.com/lifetide.india/" aria-label="Instagram" target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" aria-label="LinkedIn" target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" aria-label="X" target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Lifetide. All rights reserved.</p>
        <p>Upstream Through Community.</p>
      </div>
    </footer>
  )
}
