import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function StopMotionGallery({ images, interval = 200 }) {
  const [index, setIndex] = useState(0)
  const [isModalOpen, setModalOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(48)
  const [selectedImage, setSelectedImage] = useState(null)

  // ── Stop Motion Cycler ──
  useEffect(() => {
    if (!images || images.length === 0 || isModalOpen) return
    const id = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(id)
  }, [images, interval, isModalOpen])

  // ── Body Scroll Lock ──
  useEffect(() => {
    if (isModalOpen || selectedImage) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isModalOpen, selectedImage])

  if (!images || images.length === 0) return null

  const handleLoadMore = () => setVisibleCount(prev => prev + 48)

  return (
    <>
      {/* ── Stop Motion Thumbnail (Trigger) ── */}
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
        {images.slice(0, 100).map((src, i) => ( // Only need a subset for the cycler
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
        <div className="stop-motion-overlay">
          <span>View Archive Gallery</span>
        </div>
      </div>

      {/* ── Main Gallery Modal ── */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="gallery-modal"
          >
            {/* Modal Header */}
            <div className="gallery-modal-header">
              <div className="modal-header-content">
                <span className="eyebrow">Archive Gallery</span>
                <h2>Glimpses from the field</h2>
              </div>
              <button onClick={() => setModalOpen(false)} className="modal-close">×</button>
            </div>

            {/* Masonry Grid */}
            <div className="gallery-masonry">
              {images.slice(0, visibleCount).map((src, i) => (
                <motion.div 
                  key={src}
                  className="masonry-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "100px" }}
                  transition={{ delay: (i % 12) * 0.05 }}
                  onClick={() => setSelectedImage(src)}
                >
                  <img src={src} alt="Archive" loading="lazy" />
                  <div className="masonry-hover">
                    <span>View Large</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More Button */}
            {visibleCount < images.length && (
              <div className="load-more-container">
                <button onClick={handleLoadMore} className="btn-load-more">
                  Explore More
                </button>
              </div>
            )}

            {/* Back to Top */}
            <button 
              className="back-to-top"
              onClick={() => document.querySelector('.gallery-modal')?.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              ↑ Top
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Lightbox Context ── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setSelectedImage(null)}
          >
            <button className="lightbox-close">×</button>
            <motion.img 
              key={selectedImage}
              src={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
