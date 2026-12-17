import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { FEATURED_PROJECTS } from '../data/homeSectionsData.js'

gsap.registerPlugin(ScrollTrigger)

export default function FeaturedProjects() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = FEATURED_PROJECTS[activeIndex]

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.from('.ms-fp-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="work"
      className="ms-sec ms-container"
      aria-label="Featured Projects"
    >
      <div className="ms-sec-head">
        <div className="ms-sec-head-copy">
          <span className="ms-sec-eyebrow ms-fp-reveal">
            SELECTED WORK / 01—03
          </span>
          <h2 className="ms-sec-title ms-fp-reveal">
            Perception, shaped into experience.
          </h2>
          <p className="ms-sec-desc ms-fp-reveal">
            Every destination has a story. We bring it to life through strategic
            thinking, distinctive creative and integrated communication.
          </p>
        </div>

        <a href="#contact" className="ms-sec-link ms-fp-reveal">
          VIEW ALL PROJECTS ↗
        </a>
      </div>

      <div className="ms-fp-layout">
        <div className="ms-fp-stage">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeProject.id}
              src={activeProject.image}
              alt={activeProject.title}
              className="ms-fp-image"
              initial={{
                clipPath: 'inset(12% 0% 0% 0%)',
                scale: 1.08,
                opacity: 0.6,
              }}
              animate={{
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1,
                opacity: 1,
              }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
          <span className="ms-fp-badge">{activeProject.id} / 03</span>
        </div>

        <div className="ms-fp-panel">
          <div className="ms-fp-tabs" role="tablist" aria-label="Featured projects">
            {FEATURED_PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ms-fp-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="ms-fp-tab-left">
                    <span className="ms-fp-tab-num">{project.id}</span>
                    <span className="ms-fp-tab-title">{project.title}</span>
                  </span>
                  <span aria-hidden="true">{isActive ? '↗' : '+'}</span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              className="ms-fp-detail"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ms-fp-scope">{activeProject.scope}</span>
              <p className="ms-fp-summary">{activeProject.summary}</p>
              <a href={activeProject.href} className="ms-sec-link">
                VIEW CASE STUDY ↗
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
