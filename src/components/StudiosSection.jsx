import { motion } from 'framer-motion'
import wheel1 from '../assets/wheel/wheel-1.jpg'
import { STUDIO_PILLARS } from '../data/homeSectionsData.js'

export default function StudiosSection() {
  return (
    <section
      id="studios"
      className="ms-sec ms-sec--dark ms-container"
      aria-label="MindShift Studios"
    >
      <div className="ms-studios-layout">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ms-sec-eyebrow">THE CREATIVE PRODUCTION ARM</span>
          <h2 className="ms-sec-title">
            Stories worth seeing. Experiences worth remembering.
          </h2>
          <p className="ms-sec-desc">
            MindShift Studios brings hospitality brands to life through
            thoughtful filmmaking, photography and visual storytelling.
          </p>

          <div className="ms-studios-pills">
            {STUDIO_PILLARS.map((item) => (
              <span key={item} className="ms-studios-pill">
                {item}
              </span>
            ))}
          </div>

          <a href="#contact" className="ms-btn-light">
            EXPLORE MINDSHIFT STUDIOS ↗
          </a>
        </motion.div>

        <motion.div
          className="ms-studios-media"
          initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.5 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={wheel1}
            alt="MindShift Studios film production"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  )
}
