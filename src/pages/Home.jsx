import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import './Home.css'

// ── Countdown Timer ────────────────────────────────────────────────────────────
function Countdown() {
  const target = new Date('2026-04-04T10:30:00Z')
  const [time, setTime] = useState(getTimeLeft())

  function getTimeLeft() {
    const diff = target - new Date()
    if (diff <= 0) return null
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    }
  }

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  if (!time) return (
    <div className="cd-started"><p>The festival has begun. Join us!</p></div>
  )

  const units = [
    { val: time.days, label: 'Days' },
    { val: time.hours, label: 'Hours' },
    { val: time.minutes, label: 'Minutes' },
    { val: time.seconds, label: 'Seconds' },
  ]

  return (
    <div className="countdown">
      {units.map(({ val, label }, i) => (
        <React.Fragment key={label}>
          <div className="cd-unit">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={val}
                className="cd-num"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              >
                {String(val || 0).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <span className="cd-label">{label}</span>
          </div>
          {i < 3 && <span className="cd-sep">:</span>}
        </React.Fragment>
      ))}
    </div>
  )
}

// ── Photo Slideshow ────────────────────────────────────────────────────────────
function PhotoSlideshow() {
  const images = [
    '/home-about/_MG_9560 (Copy).JPG',
    '/home-about/IMG_3364.JPG',
    '/home-about/_MG_9521 (Copy).JPG',
    '/home-about/IMG_3367.JPG',
    '/home-about/IMG_3740.JPG',
    '/home-about/IMG_3741.JPG',
    '/home-about/IMG_3742.JPG',
    '/home-about/IMG_3746.JPG',
    '/home-about/IMG_3747.JPG',
    '/home-about/IMG_3750.JPG',
    '/home-about/IMG_3752.JPG',
    '/home-about/IMG_3753.JPG',
    '/home-about/IMG_3754.JPG',
    '/home-about/IMG_3757.JPG',
    '/home-about/IMG_3759.JPG',
  ]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="about-photo-slide">
      <AnimatePresence>
        <motion.img
          key={index}
          src={images[index]}
          alt=""
          layoutId="about-slide"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="slideshow-img"
          style={{ position: 'absolute' }}
        />
      </AnimatePresence>
    </div>
  )
}

// ── Chapter data ───────────────────────────────────────────────────────────────
const chapters = [
  {
    num: '01',
    title: 'Whose Lake Is It, Anyway?',
    date: 'Sat 4 April · 4–6 PM',
    location: 'Puttenahalli Kere, Yelahanka',
    desc: 'A lake walk with the "Rail Water Man" Ajay Singh. Explore the past, present and future of the lake through maps, photographs and lived experiences.',
    color: '#013253',
  },
  {
    num: '02',
    title: 'How Do We Restore Water Through Nature?',
    date: 'Sat 11 April · 4–6 PM',
    location: 'Puttenahalli Kere, Yelahanka',
    desc: 'An interactive workshop on bioremediation and decentralised wastewater treatment. Explore EcoSTP, DTS, SBT, Johkasou and more.',
    color: '#6B9068',
  },
  {
    num: '03',
    title: 'Embodying Water',
    date: 'Sat 18 April · 10 AM–3 PM',
    location: 'Monkey Business, Yelahanka',
    desc: 'Movement, moving image and clay workshops that engage with water as a lived sensory experience — through rhythm, gesture, time and touch.',
    color: '#1A5FA6',
  },
  {
    num: '04',
    title: 'Water, In Motion — Film Festival',
    date: 'Sun 19 April · 10 AM–7 PM',
    location: 'Bangalore Design Centre, Church St',
    desc: 'A curated film festival that listens to water, land and each other — opening space for reflection, dialogue and collective imagination.',
    color: '#013253',
  },
]

// ── Main ───────────────────────────────────────────────────────────────────────
export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const { scrollYProgress: pageScroll } = useScroll()

  const scaleX = useSpring(pageScroll, { stiffness: 100, damping: 30, restDelta: 0.001 })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } },
  }
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="hero" ref={heroRef}>
        <div className="hero-pattern-bg">
          <img src="/Brand Pattern.svg" alt="" />
        </div>

        <motion.div className="hero-inner container" style={{ opacity: heroOpacity, y: heroY }}>
          <motion.div className="hero-text" variants={stagger} initial="hidden" animate="show">
            <motion.span className="eyebrow eyebrow--blue" variants={fadeUp}>
              A Collective for Water Sustainability
            </motion.span>

            <motion.h1 variants={fadeUp}>
              "What kind of Ancestor<br />do you want to be?"
            </motion.h1>

            <motion.p className="hero-sub" variants={fadeUp}>
              One who extracted without replenishing? Or one who restored, regenerated,
              and remembered that water connects all of life.
            </motion.p>

            <motion.div variants={fadeUp} className="hero-actions">
              <Link to="/water-festival" className="btn-primary">
                Explore Lifetide 2026
              </Link>
              <Link to="/about" className="btn-outline">
                Learn about us
              </Link>
            </motion.div>
          </motion.div>

          {/* Info box */}
          <motion.div
            className="hero-info-box"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="info-box-inner">
              <span className="eyebrow eyebrow--blue">Water Festival 2026</span>
              <p className="info-dates">4 – 19 April 2026</p>
              <p className="info-location">Puttenahalli Kere & Church Street<br />Bangalore, India</p>
              <div className="info-chapters">
                {chapters.map(ch => (
                  <div key={ch.num} className="info-chapter-row">
                    <span className="info-ch-num" style={{ color: ch.color }}>{ch.num}</span>
                    <span className="info-ch-title">{ch.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            className="scroll-line"
            animate={{ scaleY: [0, 1, 0], y: [0, 0, 36] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span>Scroll</span>
        </motion.div>
      </section>

      {/* ── COUNTDOWN ──────────────────────────────────────────────────────── */}
      <section className="countdown-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="eyebrow eyebrow--blue">Lifetide Water Festival 2026</span>
            <p className="cd-title">Begins in</p>
            <Countdown />
            <p className="cd-sub">Starting 4 April 2026 · Puttenahalli Kere, Yelahanka, Bangalore</p>
          </motion.div>
        </div>
      </section>

      {/* ── PARTNERS MARQUEE ────────────────────────────────────────────────── */}
      <div className="marquee-wrap">
        <div className="marquee-inner">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="marquee-group">
              <div className="partner-logo-box"><img src="/partners/Forest Department.png" alt="Forest Department" style={{ height: '80px' }} /></div>
              <div className="partner-logo-box"><img src="/partners/EMPRI.png" alt="EMPRI" style={{ height: '175px' }} /></div>
              <div className="partner-logo-box"><img src="/partners/WICCI Without bg.png" alt="WICCI" style={{ height: '70px' }} /></div>
              <div className="partner-logo-box"><img src="/partners/YPLBCT without bg.png" alt="YPLBCT" style={{ height: '70px' }} /></div>
              <div className="partner-logo-box"><img src="/partners/Blr Design Centre.png" alt="Bangalore Design Centre" style={{ height: '40px' }} /></div>
              <div className="partner-logo-box"><img src="/partners/Kriti Film Club.jpeg" alt="Kriti Film Club" style={{ height: '70px' }} /></div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHO WE ARE ──────────────────────────────────────────────────────── */}
      <section className="about-intro">
        <div className="container">
          <div className="about-intro-inner">
            <motion.div
              className="about-photo-grid"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            >
              <PhotoSlideshow />
            </motion.div>

            <motion.div
              className="about-intro-text"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
            >
              <span className="eyebrow eyebrow--blue">Who We Are</span>
              <h2>A collective for water sustainability, justice and harmony.</h2>
              <p>
                Working with respect for water as a practice towards respecting all forms of life.
              </p>
              <p>
                Lifetide is a creative habitat for learners and practitioners with various abilities
                to discuss actionable ideas that support children in developing skills to protect,
                preserve and conserve natural ecosystems.
              </p>
              <Link to="/about" className="btn-primary" style={{ marginTop: '2.5rem', display: 'inline-flex' }}>
                Meet the Collective
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CHAPTERS GRID ───────────────────────────────────────────────────── */}
      <section className="chapters-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow eyebrow--blue">Lifetide 2026 — Four Chapters</span>
            <h2>Upstream Through Community</h2>
          </motion.div>

          <div className="chapters-grid">
            {chapters.map((ch, i) => (
              <motion.div
                key={ch.num}
                className="chapter-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
              >
                <div className="chapter-card-accent" style={{ background: ch.color }} />
                <div className="chapter-card-body">
                  <span className="chapter-num" style={{ color: ch.color }}>{ch.num}</span>
                  <h3>{ch.title}</h3>
                  <p className="chapter-meta">{ch.date} · {ch.location}</p>
                  <p className="chapter-desc">{ch.desc}</p>
                  <Link to="/water-festival" className="chapter-link">
                    Explore Chapter →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENGAGE ──────────────────────────────────────────────────────────── */}
      <section className="engage-teaser">
        <div className="container">
          <motion.div
            className="engage-teaser-inner"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="eyebrow eyebrow--white">Join Us</span>
            <h2>How would you like to engage<br />with water and sanitation?</h2>
            <p>
              Whether you're a learner, practitioner, collaborator or potential partner —
              Lifetide invites you to act, not someday, but now.
            </p>
            <Link to="/contact" className="btn-outline-dark">
              Engage with Lifetide
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
