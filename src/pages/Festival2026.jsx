import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Waves } from '../components/ui/wave-background'
import './Festival2026.css'

const CalendarIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const ClockIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const PinIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const StarIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;

const chapters = [
  {
    id: 'chapter1',
    num: '01',
    title: 'Whose Lake Is It, Anyway?',
    lead: 'Kirti Chandra',
    date: 'Saturday, 4 April 2026',
    time: '4:00 – 6:00 PM',
    location: 'Puttenahalli Kere, Yelahanka',
    color: '#013253',
    body: [
      `Lifetide invites local communities, children, and neighbourhood residents to join us for a lake walk with the "Rail Water Man," Ajay Singh. Together, we will explore the past, present, and future of the lake.`,
      `We invite you to bring and share your images, videos, and lived experiences as we collectively engage with water, biodiversity, and the lake through maps, photographs, and films.`,
    ],
    media: { type: 'video', url: '/festival2026/PXL_20260310_015111389~2.mp4' }
  },
  {
    id: 'chapter2',
    num: '02',
    title: 'How Do We Restore Water Through Nature-Based Systems?',
    lead: 'Leone Louis',
    date: 'Saturday, 11 April 2026',
    time: '4:00 – 6:00 PM',
    location: 'Puttenahalli Kere, Yelahanka',
    color: '#6B9068',
    body: [
      `An interactive workshop introducing bioremediation and decentralised wastewater treatment systems. Participants will explore different technologies and collaboratively envision sustainable ways to manage sewage at source.`,
      `This session is especially relevant for anyone dealing with inefficient, power-intensive STPs that are failing or going defunct, or those seeking zero- or low-power alternatives.`,
    ],
    workshops: [
      { name: 'EcoSTP', desc: 'Ecological sewage treatment plants' },
      { name: 'DTS', desc: 'Decentralised treatment systems' },
      { name: 'SBT', desc: 'Sequential batch treatment' },
      { name: 'Johkasou', desc: 'Prefab STP designed by Japanese Government' },
    ],
    media: { type: 'video', url: '/festival2026/PXL_20250810_083118842.mp4' }
  },
  {
    id: 'chapter3',
    num: '03',
    title: 'Embodying Water',
    lead: 'Aditya Verma & Gayathry Sreejith',
    date: 'Saturday, 18 April 2026',
    time: '10:00 AM – 3:00 PM',
    location: 'Monkey Business, Yelahanka',
    color: '#1A5FA6',
    body: [
      `'Embodying Water' invites participants to engage with water, not as an external resource, but as a lived sensory experience — something that moves through bodies, materials and ways of expression.`,
      `Bringing together practices across movement, moving images and material explorations, the workshop opens up different ways of understanding water through doing.`,
    ],
    status: 'Announcing Soon',
    workshops: [
      { name: 'Body Movement', desc: 'Explores how water can be felt through rhythm, gesture and breath.' },
      { name: 'Moving Image', desc: 'Experimental animation workshop: approaching water through time and image.' },
      { name: 'Clay Workshop', desc: 'Engages with water through touch and material, showing how water shapes and is held within the earth.' },
    ],
    media: { type: 'image', url: '/festival2026/PXL_20250227_084332322.jpg' }
  },
  {
    id: 'chapter4',
    num: '04',
    title: 'Water, In Motion — Film Festival',
    lead: 'Gayathry Sreejith & Aditya Verma',
    date: 'Sunday, 19 April 2026',
    time: '10:00 AM – 7:00 PM',
    location: 'Bangalore Design Centre, Church Street',
    color: '#013253',
    body: [
      `The film festival tries to engage with water as a lived, everyday reality, rather than a distant crisis. The film festival is all about listening — to water, to land and to each other.`,
      `It recognises that environmental challenges are deeply intertwined with memory, culture and lived experience. The film screenings invite space for reflections, dialogue and participation.`,
    ],
    media: { type: 'video', url: '/festival2026/PXL_20260327_124311759.mp4' }
  },
]

const partners = [
  { name: 'Forest Department', img: '/partners/Forest Department.png', height: '80px' },
  { name: 'EMPRI', img: '/partners/EMPRI.png', height: '175px' },
  { name: 'WICCI Water Resource Council', img: '/partners/WICCI Without bg.png', height: '70px' },
  { name: 'Yelahanka Puttenahalli Lake Bird Conservation Trust', img: '/partners/YPLBCT without bg.png', height: '70px' },
  { name: 'Bangalore Design Centre', img: '/partners/Blr Design Centre.png', height: '40px' },
  { name: 'Kriti Film Club', img: '/partners/Kriti Film Club.jpeg', height: '70px' },
]

export default function Festival2026() {
  return (
    <>
      {/* ── HERO with wave background ──────────────────────────────────────── */}
      <section className="festival-hero">
        <Waves
          backgroundColor="transparent"
          strokeColor="rgba(1, 50, 83, 0.18)"
          pointerSize={0.5}
          className="festival-hero-waves"
        />
        <div className="festival-hero-overlay" />

        <div className="container festival-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow eyebrow--blue">Water Festival 2026</span>
            <h1 className="festival-title">
              Upstream Through<br />Community
            </h1>
            <p className="festival-sub">
              An interdisciplinary exploration of water through cultural, social and ecological
              perspectives. 4 – 19 April 2026 · Bangalore.
            </p>
            <div className="festival-hero-actions">
              <a href="#chapter1" className="btn-primary">Explore Chapters</a>
              <Link to="/contact" className="btn-outline">Collaborate with Us</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Curatorial Note ────────────────────────────────────────────────── */}
      <section className="curatorial-note">
        <div className="container">
          <div className="curatorial-inner">
            <motion.div
              className="curatorial-sidebar"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">Curatorial Note</span>
              <div className="curatorial-rule" />
              <p className="curatorial-org">Lifetide<br />Water Festival</p>
            </motion.div>

            <motion.div
              className="curatorial-body"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p>
                Lifetide adopts an interdisciplinary approach to understanding water and its histories
                through cultural, social and ecological perspectives. While visual narratives remain
                important, the emphasis here moves beyond art into lived practices, local knowledge
                systems and community-led stewardship.
              </p>
              <p>
                Historically, communities have been protectors of every drop of water that falls from
                the sky, seeps into the earth and travels back again. In recent decades, water
                management has shifted from localised and holistic practices to increasingly centralised
                systems shaped by consumerist culture.
              </p>
              <p>
                Guided by principles inspired by life itself, Lifetide draws from biomimicry — where
                there is no concept of waste and every output becomes a resource. Whether it is water
                hyacinth in a lake or sewage from apartments, these are viewed not as problems but as
                opportunities.
              </p>
              <p>
                At its heart, Lifetide seeks to bring people closer to water and create spaces where
                children — the young elders — share their wisdom on caring for resources that belong
                to their future.
              </p>
              <div className="curatorial-media">
                <img src="/festival2026/PXL_20251018_121844547.PORTRAIT.jpg" alt="Curatorial contextual image" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Chapters ──────────────────────────────────────────────────────── */}
      {chapters.map((ch, i) => (
        <section
          key={ch.id}
          id={ch.id}
          className={`chapter-section ${i % 2 === 1 ? 'chapter-section--alt' : ''}`}
        >
          <div className="container">
            <div className="chapter-inner">
              <motion.div
                className="chapter-sidebar"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="chapter-num-large" style={{ color: ch.color }}>
                  {ch.num}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>Chapter {ch.num}</span>
                  {ch.status && <span className="status-tag">{ch.status}</span>}
                </div>
                <h3>{ch.title}</h3>
                <ul className="chapter-meta-list">
                  <li><span className="meta-icon"><CalendarIcon /></span> {ch.date}</li>
                  <li><span className="meta-icon"><ClockIcon /></span> {ch.time}</li>
                  <li><span className="meta-icon"><PinIcon /></span> {ch.location}</li>
                  <li><span className="meta-icon"><StarIcon /></span> Lead: {ch.lead}</li>
                </ul>
                <Link to="/contact" className="chapter-register">Register Interest →</Link>
              </motion.div>

              <motion.div
                className="chapter-body"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                {ch.body.map((p, j) => <p key={j}>{p}</p>)}

                {ch.media && (
                  <motion.div 
                    className="chapter-media"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    {ch.media.type === 'video' ? (
                      <video src={ch.media.url} autoPlay loop muted playsInline />
                    ) : (
                      <img src={ch.media.url} alt="" loading="lazy" />
                    )}
                  </motion.div>
                )}

                {ch.workshops && (
                  <div className="workshops-grid">
                    {ch.workshops.map(w => (
                      <motion.div
                        key={w.name}
                        className="workshop-card"
                        style={{ borderTopColor: ch.color }}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                      >
                        <h4>{w.name}</h4>
                        <p>{w.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* ── Partners ──────────────────────────────────────────────────────── */}
      <section className="partners-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">Festival Partners</span>
            <h2>In collaboration with</h2>
            <div className="partners-list">
              {partners.map(p => (
                <div key={p.name} className="partner-tag">
                  <img src={p.img} alt={p.name} title={p.name} style={{ height: p.height }} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="festival-cta">
        <div className="container">
          <motion.div
            className="festival-cta-inner"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Lifetide invites you to act —<br />not someday, but now.</h2>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary">Engage with Lifetide</Link>
              <Link to="/archive" className="btn-outline-dark">View Previous Festivals</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
