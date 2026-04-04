import { motion } from 'framer-motion'
import './About.css'

const coreTeam = [
  { name: 'Simar Kohli', role: 'Founder, Activist & Biomimicry Educator', initial: 'SK', instagram: 'https://www.instagram.com/simar.bija/', bio: `An activist, biomimicry educator and water entrepreneur. Founder of Lifetide and co-founder of EcoSTP Technologies Pvt Limited, she has been promoting zero power STP technology, Johkasou (prefab STP designed by Japanese Government) and is currently researching on the application of Jain philosophy of Nonviolence in the sanitation space.`, photo: '/team/Simar.jpeg', placeholder: false },
  { name: 'Amith Venkataramaiah', role: 'Multimedia Artist', initial: 'AV', instagram: 'https://www.instagram.com/amyth_8/', bio: `A multimedia artist who transforms discarded materials into visual and sound art. Central to his practice is the construction of custom DIY instruments—noise-making devices built from salvaged objects that challenge traditional music production through raw, chaotic energy. His work turns industrial refuse and natural elements into provocative artistic experiences.`, photo: '/team/Amyth Venkatramaiah.jpeg', placeholder: false },
  { name: 'Naveen', role: 'Lead Designer', initial: 'NV', instagram: 'https://www.instagram.com/naneen._', linkedin: 'https://www.linkedin.com/in/naveen-kumar-336a3022a/', bio: 'Multidisciplinary artist based in Bangalore. Designer by day, software engineer by night. Works with founders to craft strategic pitch decks and creates eye-catching visuals for brands. Inspired by water, driven by street photography, always exploring. Find at naneen._', photo: '/team/Naveen.JPG', placeholder: false },
]

const collective = [
  { name: 'Kirti Chandra', role: 'Designer & Environmentalist', initial: 'KC', instagram: 'https://www.instagram.com/kirti_chandraa/', linkedin: 'https://www.linkedin.com/in/kirti-chandra-321ba2221/', bio: `Has extensively designed parts and systems for Automated Ice Reservoirs (AIRs), securing water for villages in Ladakh's high-altitude regions. Back in Bangalore, Kirti works with Biome Environmental Trust focusing on the city's vital watersheds — rainwater harvesting, shallow aquifer management, community building and research.`, photo: '/team/Kirti.jpeg', placeholder: false },
  { name: 'Gayathry Sreejith', role: 'Communication Designer & Filmmaker', initial: 'GY', instagram: 'https://www.instagram.com/gayathry_sreejith/', bio: `A communication designer and filmmaker from Kerala. A graduate of NID, her practice lies at the intersection of visual storytelling, ecology, and community engagement. She works with Dakshin Foundation, engaging closely with coastal and ecological contexts. Her films explore the lives, practices, and transitions within indigenous communities.`, photo: '/team/Gayathry.jpeg', placeholder: false },
  { name: 'Aditya Verma', role: 'Artivist & Filmmaker', initial: 'AV', instagram: 'https://www.instagram.com/borayahua_aditya/', bio: `An interdisciplinary artivist and filmmaker from Dehradun. His work emerges from long-term engagements with people, landscapes, and lived histories — reflecting on listening, silence, memory, and sound. Working across documentary film, experimental animation, photography, and multimedia installations, he draws from fieldwork and evolving personal archives shaped by participatory processes.`, photo: '/team/Aditya.jpeg', placeholder: false },
  { name: 'Shree Tej', role: 'Design Traveller & Storyteller', initial: 'ST', bio: `Shree Tej is a design traveller with a deep passion for making, participatory-action research, and storytelling. He has explored diverse techniques and developed material libraries across various geographies and crafts within India. His work bridges craft, storytelling and art education, focusing on problem-solving and innovation in the areas. Shree’s practice is grounded in collaborative work with local communities, shaped by loal narratives and a philosophical and critical approach to design.`, photo: '/team/Shree Tej.jpg', placeholder: false },
  { name: 'Sant Mote', role: 'Visual Artist & Designer', initial: 'SM', bio: `An independent creative from Bangalore. His work moves fluidly between 3D, Motion Design and crafting experiences that live at the edge of art and technology. With a deep admiration for the natural world he likes to explore remote regions of the country through alpine hiking.`, photo: '/team/Sant Mote.jpg', placeholder: false },
  { name: 'Dara Okat', role: 'Musician, Filmmaker & Artist', initial: 'DO', instagram: 'https://www.instagram.com/okatroom/', bio: `An independent musician, filmmaker and artist living in Tiruvannamalai, South India. He has worked in graphic design and branding for several years in Dubai, Mumbai and London. In 2016, Aatmasphere was born — a sonic experiment exploring collective consciousness, authentic movement, and deep stillness through music.`, photo: '/team/Dara Okat.jpeg', placeholder: false },
  { name: 'Kalki the Kraken', role: 'Artist & Storyteller (they/them)', initial: 'KK', instagram: 'https://www.instagram.com/kalkithekraken/', bio: `A trans nonbinary artist based in Bengaluru with a background in architecture and narrative storytelling. MFA in Comics from San Francisco. They create comics about history and contemporary non-fiction, and have been involved in community organisations in the Bay Area — soup kitchens, tenant organising, political education and mutual aid. Find them @kalkithekraken.`, photo: '/team/Kalki.jpeg', placeholder: false },
  { name: 'Karla Loreto Matus Bravo', role: 'Artist', initial: 'KL', instagram: 'https://www.instagram.com/keisenk/', bio: `Originally from Chile in South America, is an integral artist primarily focused on Indian classical dance forms such as Kathak and Bharatanatyam. She is deeply interested in narratives and storytelling through the language of dance.`, photo: '/team/Karla.jpeg', placeholder: false },
]

function TeamCard({ member, index }) {
  return (
    <motion.div
      className={`team-card ${member.placeholder ? 'team-card--placeholder' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="team-photo">
        {member.photo ? (
          <img src={member.photo} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
        ) : (
          <div className="team-initials">{member.initial}</div>
        )}
      </div>
      <div className="team-info">
        <h3>{member.name}</h3>
        <p className="team-role">{member.role}</p>
        {!member.placeholder && <p className="team-bio">{member.bio}</p>}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', opacity: 0.6 }}>
          {member.instagram && (
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.6} onMouseLeave={e => e.currentTarget.style.opacity=1}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          )}
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity=0.6} onMouseLeave={e => e.currentTarget.style.opacity=1}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function About() {
  return (
    <>
      {/* Page Header */}
      <header className="page-header" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="hero-pattern-bg" style={{ left: '-10%', right: 'auto', width: '60%', transform: 'scaleX(-1)' }}>
          <img src="/Brand Pattern.svg" alt="" style={{ opacity: 0.8 }} />
        </div>
        
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          >
            <span className="eyebrow eyebrow--blue">Who We Are</span>
            <h1>A collective for water<br />sustainability, justice and harmony.</h1>
            <p className="page-header-sub">
              Working with respect for water as a practice towards respecting all forms of life.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Vision + Mission */}
      <section className="about-vision" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="hero-pattern-bg" style={{ right: '-5%', left: 'auto', width: '55%' }}>
          <img src="/Brand Pattern.svg" alt="" style={{ opacity: 0.8 }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="vision-inner">
            <motion.div
              className="vision-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="eyebrow">Our Vision</span>
              <h2>Working with respect for water as a practice towards respecting all forms of life.</h2>
            </motion.div>

            <motion.div
              className="mission-text"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <span className="eyebrow">Our Mission</span>
              <p className="mission-body">
                Lifetide is a creative habitat for learners and practitioners with various abilities
                to discuss actionable ideas that support children in developing skills to protect,
                preserve and conserve natural ecosystems.
              </p>
              <p className="mission-body">
                Through biomimicry, community-led stewardship, and interdisciplinary engagement,
                we activate movements toward water abundance — rooted in local knowledge and
                principles derived from nature itself.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="hero-pattern-bg" style={{ left: 0, right: 0, top: 0, width: '100%', height: '100%', opacity: 0.15 }}>
          <img src="/Brand Pattern.svg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">The Collective</span>
            <h2>Meet the team</h2>
          </motion.div>

          <div className="team-section-group">
            <h3 className="team-group-title">Core Team</h3>
            <div className="team-grid">
              {coreTeam.map((member, i) => (
                <TeamCard key={member.name} member={member} index={i} />
              ))}
            </div>
          </div>

          <div className="team-section-group" style={{ marginTop: '5rem' }}>
            <h3 className="team-group-title">The Collective</h3>
            <div className="team-grid">
              {collective.map((member, i) => (
                <TeamCard key={member.name} member={member} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
