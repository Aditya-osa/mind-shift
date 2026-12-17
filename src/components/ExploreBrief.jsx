import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { BRIEF_OPTIONS } from '../data/homeSectionsData.js'

export default function ExploreBrief() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeBrief = BRIEF_OPTIONS[activeIndex]

  return (
    <section
      id="brief"
      className="ms-sec ms-sec--dark ms-container"
      aria-label="Explore By Brief"
    >
      <div className="ms-sec-head">
        <div className="ms-sec-head-copy">
          <span className="ms-sec-eyebrow">WHAT BRINGS YOU HERE?</span>
          <h2 className="ms-sec-title">What would you like to shift?</h2>
          <p className="ms-sec-desc">
            Whether you&apos;re introducing something new or changing how the
            world sees your brand, let&apos;s find the right way forward.
          </p>
        </div>
      </div>

      <div className="ms-brief-layout">
        <div className="ms-brief-list">
          {BRIEF_OPTIONS.map((item, idx) => (
            <motion.a
              key={item.num}
              href={item.href}
              className={`ms-brief-row ${idx === activeIndex ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="ms-brief-num">{item.num}</span>
              <div>
                <h3 className="ms-brief-title">{item.title}</h3>
                <p className="ms-brief-desc">{item.description}</p>
              </div>
              <span className="ms-brief-arrow" aria-hidden="true">
                ↗
              </span>
            </motion.a>
          ))}
        </div>

        <div className="ms-brief-preview" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeBrief.num}
              src={activeBrief.image}
              alt=""
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
