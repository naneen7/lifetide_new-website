import { motion } from 'framer-motion'
import StopMotionGallery from '../components/StopMotionGallery'
import './Archive.css'

import { stopMotionImages } from '../data/archiveImages.js'

const events = [
  {
    title: 'First Lifetide Event',
    venue: 'Bhoomi College, Bangalore',
    desc: 'With Professor Vinod Gaur and Piyush Manush.',
    ytId: 'dgNFARoRuuY',
    start: 164,
  },
  {
    title: 'First Water Festival',
    venue: 'Shoonya, Lalbagh Rd, Bangalore',
    desc: 'Lifetide\'s inaugural water festival.',
    ytId: 'JygfEYIZ_JA',
    start: 0,
  },
]

export default function Archive() {
  return (
    <>
      <header className="page-header">
        {/* Background handled globally */}
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <span className="eyebrow eyebrow--light">Archive</span>
            <h1>Previous Water Festivals</h1>
            <p className="page-header-sub">Documenting our journey of water stewardship, community and ecological exploration.</p>
          </motion.div>
        </div>
      </header>

      <section className="archive-section">
        <div className="container">
          <div className="video-grid">
            {events.map((e, i) => (
              <motion.div key={e.ytId} className="video-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="video-embed">
                  <iframe
                    src={`https://www.youtube.com/embed/${e.ytId}${e.start ? `?start=${e.start}` : ''}`}
                    title={e.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="video-info">
                  <h3>{e.title}</h3>
                  <p className="video-venue">{e.venue}</p>
                  <p>{e.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="stop-motion-section" style={{ marginTop: '5rem', marginBottom: '2rem' }}>
            <motion.h3 
              initial={{opacity: 0, y: 15}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', marginBottom: '2rem', color: 'var(--ink)' }}
            >
              Glimpses from the field
            </motion.h3>
            <StopMotionGallery images={stopMotionImages} interval={150} />
          </div>
        </div>
      </section>
    </>
  )
}
