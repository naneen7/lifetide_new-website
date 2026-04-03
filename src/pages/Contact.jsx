import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm, ValidationError } from '@formspree/react'
import './Contact.css'

const options = [
  { value: 'learner', label: 'As a Learner' },
  { value: 'practitioner', label: 'As a Practitioner' },
  { value: 'collaborator', label: 'As a Potential Collaborator' },
  { value: 'sponsor', label: 'As a Potential Sponsor' },
  { value: 'other', label: 'Other' },
]

export default function Contact() {
  const [selected, setSelected] = useState('')
  const [state, handleSubmitFormspree] = useForm('mnjogqwr');

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const formData = new FormData(e.currentTarget)
    const payload = Object.fromEntries(formData.entries())

    // 1. Local development save to CSV in background
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(console.error)

    // 2. Official Formspree submission using the hook's handler
    // We call it synchronously to ensure the event context is preserved
    handleSubmitFormspree(e)
  }

  return (
    <>
      <header className="page-header">
        {/* Background handled globally */}
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <span className="eyebrow eyebrow--light">Engage</span>
            <h1>How would you like<br />to engage with water?</h1>
          </motion.div>
        </div>
      </header>

      <section className="contact-section">
        <div className="container">
          <div className="contact-inner">
            <motion.div className="contact-info"
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">Get in Touch</span>
              <h2>Lifetide invites you to act — not someday, but now.</h2>
              <p>Whether you're a learner, practitioner, collaborator or potential partner, there is space for you in this collective.</p>
              <div className="contact-details">
                <p><strong>Email</strong><br /><a href="mailto:team.lifetide@gmail.com">team.lifetide@gmail.com</a></p>
                <p><strong>Location</strong><br />Bangalore, India</p>
                <div>
                  <p style={{ marginBottom: '1rem' }}><strong>Festival 2026</strong><br />April 4–19, 2026<br />Yelahanka & Bangalore</p>
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLSf4xHXneePnPObQWUlQmBoVke_ZOpSv2kgmk4GZxFxq4B3KWA/viewform" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'inline-block', fontSize: '0.9rem', padding: '0.7rem 1.5rem', width: 'auto', color: '#ffffff' }}>
                    Register Now
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div className="contact-form-wrap"
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            >
              {state.succeeded ? (
                <motion.div className="form-success"
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
                >
                  <img src="/Logo.svg" alt="Lifetide" style={{ width: 80, margin: '0 auto 1.5rem auto', display: 'block' }} />
                  <h3>Thank you for reaching out.</h3>
                  <p>We'll be in touch soon. Every connection matters.</p>
                </motion.div>
              ) : (
                <form 
                  className="contact-form" 
                  onSubmit={handleSubmit}
                >
                  <p className="form-section-label">I want to engage...</p>
                  <div className="engage-options">
                    {options.map(o => (
                      <label key={o.value} className={`engage-option ${selected === o.value ? 'selected' : ''}`}>
                        <input type="radio" name="engage" value={o.value} onChange={() => setSelected(o.value)} required />
                        {o.label}
                      </label>
                    ))}
                    <ValidationError prefix="Engagement" field="engage" errors={state.errors} />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Name *</label>
                      <input type="text" name="name" required placeholder="Your name" />
                      <ValidationError prefix="Name" field="name" errors={state.errors} />
                    </div>
                    <div className="form-group">
                      <label>Email *</label>
                      <input type="email" name="email" required placeholder="your@email.com" />
                      <ValidationError prefix="Email" field="email" errors={state.errors} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Organisation / Affiliation</label>
                    <input type="text" name="org" placeholder="Where are you from?" />
                    <ValidationError prefix="Organisation" field="org" errors={state.errors} />
                  </div>

                  <div className="form-group">
                    <label>Message</label>
                    <textarea rows={4} name="message" required placeholder="Tell us about yourself and how you'd like to engage..." />
                    <ValidationError prefix="Message" field="message" errors={state.errors} />
                  </div>

                  <button type="submit" className="btn-primary" disabled={state.submitting}>
                    {state.submitting ? 'Sending...' : 'Send Message'}
                  </button>
                  
                  {state.errors && state.errors.length > 0 && (
                    <p style={{ color: '#ff4d4f', fontSize: '0.85rem', marginTop: '1rem' }}>
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

