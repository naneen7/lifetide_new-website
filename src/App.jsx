import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Festival2026 from './pages/Festival2026'
import Archive from './pages/Archive'
import Contact from './pages/Contact'
import BrandRipple from './components/BrandRipple'
import './styles/global.css'

import ContactsAdmin from './pages/ContactsAdmin'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppContent() {
  const { hash } = useLocation()
  
  if (hash === '#contact') {
    return <ContactsAdmin />
  }

  return (
    <>
      <ScrollToTop />
      <BrandRipple />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/festival-2026" element={<Festival2026 />} />
          <Route path="/water-festival" element={<Festival2026 />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contacts" element={<ContactsAdmin />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
