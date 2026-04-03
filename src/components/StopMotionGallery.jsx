import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function StopMotionGallery({ images, interval = 200 }) {
  const [index, setIndex] = useState(0)
  const [isModalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (!images || images.length === 0 || isModalOpen) return
    const id = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(id)
  }, [images, interval, isModalOpen])

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isModalOpen])

  if (!images || images.length === 0) return null

  return (
    <>
      <div 
        onClick={() => setModalOpen(true)}
        style={{
          width: '100%',
          aspectRatio: '16/9',
          overflow: 'hidden',
          borderRadius: '12px',
          position: 'relative',
          background: 'var(--bg-alt)',
          boxShadow: 'var(--shadow-md)',
          cursor: 'pointer'
        }}
        className="stop-motion-trigger"
      >
        {images.map((src, i) => (
          <img 
            key={src} 
            src={src} 
            alt="Stop motion frame" 
            style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              objectFit: 'cover',
              opacity: i === index ? 1 : 0,
              transition: 'opacity 0s',
              willChange: 'opacity'
            }}
          />
        ))}
        <div style={{
          position: 'absolute', inset: 0, 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(1, 50, 83, 0.2)',
          opacity: 0, transition: 'opacity 0.3s'
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = 1}
        onMouseLeave={e => e.currentTarget.style.opacity = 0}
        >
          <span style={{ 
            background: 'var(--white)', padding: '0.75rem 1.75rem', borderRadius: '30px', 
            fontFamily: 'DM Sans', fontSize: '0.85rem', fontWeight: 600, color: 'var(--blue)' 
          }}>
            Click to view gallery
          </span>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed', inset: 0, zIndex: 9999, 
              background: 'var(--bg)', overflowY: 'auto', 
              padding: '6rem 2vw',
            }}
          >
            <button 
              onClick={() => setModalOpen(false)} 
              style={{
                position: 'fixed', top: '2rem', right: '3rem', 
                fontSize: '2.5rem', background: 'none', border: 'none', 
                cursor: 'pointer', zIndex: 10000, color: 'var(--ink)'
              }}
            >
              ×
            </button>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
              gap: '2rem', maxWidth: '1400px', margin: '0 auto' 
            }}>
              {images.map((src, i) => (
                <motion.img 
                  key={src} src={src} 
                  loading="lazy"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "200px" }}
                  transition={{ delay: (i % 20) * 0.05 }}
                  style={{ width: '100%', borderRadius: '8px', objectFit: 'cover', aspectRatio: '4/3', boxShadow: 'var(--shadow-sm)', backgroundColor: 'rgba(0,0,0,0.02)' }} 
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
