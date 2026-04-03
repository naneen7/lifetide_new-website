import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import './BrandRipple.css'

export default function BrandRipple() {
  const { pathname } = useLocation()
  
  if (pathname === '/festival-2026' || pathname === '/water-festival') {
    return null
  }

  return (
    <div className="brand-ripple-container" aria-hidden="true">
      <motion.img 
        src="/BrandPattern.svg" 
        alt="" 
        className="brand-ripple-img"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.08, 0.15, 0.08]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  )
}
