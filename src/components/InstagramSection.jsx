import { motion } from 'framer-motion'
import { SOCIAL_REELS } from '../data/homeSectionsData.js'

export default function InstagramSection() {
  return (
    <section
      id="perspectives"
      className="ms-sec ms-container"
      aria-label="From Our Social World"
    >
      <div className="ms-sec-head">
        <div className="ms-sec-head-copy">
          <span className="ms-sec-eyebrow">FROM OUR SOCIAL WORLD</span>
          <h2 className="ms-sec-title">A closer look at what moves us.</h2>
          <p className="ms-sec-desc">
            Ideas, inspirations and visual stories from the world of
            hospitality and beyond.
          </p>
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="ms-sec-link"
        >
          FOLLOW OUR JOURNEY ↗
        </a>
      </div>

      <div className="ms-ig-grid">
        {SOCIAL_REELS.map((reel, idx) => (
          <motion.a
            key={reel.id}
            href={reel.href}
            target="_blank"
            rel="noreferrer"
            className="ms-ig-card"
            aria-label={reel.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img src={reel.image} alt={reel.label} loading="lazy" />
            <div className="ms-ig-play" aria-hidden="true">
              <span className="ms-ig-play-btn">▶</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
