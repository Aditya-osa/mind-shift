import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { FEATURED_PROJECTS } from '../data/homeSectionsData.js'

gsap.registerPlugin(ScrollTrigger)

const PROJECT_PROGRESS_STOPS = [0.05, 0.48, 0.86]

export default function FeaturedProjects({ onScrollTo }) {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const stageRef = useRef(null)
  const titleRef = useRef(null)
  const detailRef = useRef(null)
  const scrollTriggerRef = useRef(null)
  const activeIndexRef = useRef(0)

  const [activeIndex, setActiveIndex] = useState(0)
  const activeProject = FEATURED_PROJECTS[activeIndex]

  useEffect(() => {
    const section = sectionRef.current
    const pinContainer = pinRef.current
    const stage = stageRef.current
    if (!section || !pinContainer || !stage) return

    const images = Array.from(stage.querySelectorAll('.ms-fp-image'))
    if (images.length < 3) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const mm = gsap.matchMedia()

    mm.add('(min-width: 992px)', () => {
      images.forEach((img, idx) => {
        gsap.set(img, {
          opacity: idx === 0 ? 1 : 0,
          scale: 1,
          clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
          zIndex: idx + 1,
        })
      })

      const st = ScrollTrigger.create({
        trigger: pinContainer,
        start: 'top 96px',
        end: '+=2100',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress
          const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2
          if (nextIdx === activeIndexRef.current) return

          const prevIdx = activeIndexRef.current
          activeIndexRef.current = nextIdx
          setActiveIndex(nextIdx)

          if (prefersReduced) {
            images.forEach((img, i) => {
              gsap.set(img, {
                opacity: i === nextIdx ? 1 : 0,
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1,
              })
            })
            return
          }

          gsap.to(images[prevIdx], {
            opacity: 0,
            duration: 0.45,
            ease: 'power3.out',
            overwrite: 'auto',
          })

          gsap.fromTo(
            images[nextIdx],
            {
              opacity: 1,
              clipPath: 'inset(100% 0% 0% 0%)',
              scale: 1.05,
            },
            {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 0.85,
              ease: 'power3.out',
              overwrite: 'auto',
            },
          )

          if (titleRef.current) {
            gsap.fromTo(
              titleRef.current,
              { y: 28, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' },
            )
          }

          if (detailRef.current) {
            gsap.fromTo(
              detailRef.current,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                delay: 0.08,
                ease: 'power3.out',
                overwrite: 'auto',
              },
            )
          }
        },
      })

      scrollTriggerRef.current = st
      return () => {
        st.kill()
        scrollTriggerRef.current = null
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  function handleSelectProject(idx) {
    const st = scrollTriggerRef.current
    if (st && window.innerWidth >= 992 && onScrollTo) {
      const targetY = st.start + PROJECT_PROGRESS_STOPS[idx] * (st.end - st.start)
      onScrollTo(targetY)
      return
    }
    activeIndexRef.current = idx
    setActiveIndex(idx)
  }

  return (
    <section
      ref={sectionRef}
      id="work"
      className="ms-sec ms-container"
      aria-label="Featured Projects"
    >
      <div ref={pinRef} className="ms-fp-pin">
        <div className="ms-sec-head">
          <div className="ms-sec-head-copy">
            <h2 className="ms-sec-title">Perception, shaped into experience.</h2>
            <p className="ms-sec-desc">
              Every destination has a story. We bring it to life through strategic
              thinking, distinctive creative and integrated communication.
            </p>
          </div>

          <a href="#contact" className="ms-sec-link">
            VIEW ALL PROJECTS ↗
          </a>
        </div>

        {/* Desktop Interactive Pinned Showcase */}
        <div className="ms-fp-layout">
        <div ref={stageRef} className="ms-fp-stage">
          {FEATURED_PROJECTS.map((project) => (
            <img
              key={project.id}
              src={project.image}
              alt={project.title}
              className="ms-fp-image"
              loading="eager"
            />
          ))}
          <span className="ms-fp-badge">{activeProject.id} / 03</span>
        </div>

        <div className="ms-fp-panel">
          <div className="ms-fp-active-info">
            <div className="ms-fp-title-mask">
              <h3 ref={titleRef} className="ms-fp-active-title">
                {activeProject.title}
              </h3>
            </div>
            <div ref={detailRef} className="ms-fp-detail">
              <span className="ms-fp-scope">{activeProject.scope}</span>
              <p className="ms-fp-summary">{activeProject.summary}</p>
              <a href={activeProject.href} className="ms-sec-link">
                VIEW CASE STUDY ↗
              </a>
            </div>
          </div>

          <div
            className="ms-fp-tabs"
            role="tablist"
            aria-label="Featured projects"
          >
            {FEATURED_PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ms-fp-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectProject(idx)}
                >
                  <span className="ms-fp-tab-left">
                    <span className="ms-fp-tab-num">{project.id}</span>
                    <span className="ms-fp-tab-title">{project.title}</span>
                  </span>
                  <span aria-hidden="true">{isActive ? '↗' : '—'}</span>
                </button>
              )
            })}
          </div>
        </div>
        </div>
      </div>

      {/* Mobile Natural Stacked Layout */}
      <div className="ms-fp-mobile-stack">
        {FEATURED_PROJECTS.map((project) => (
          <article key={project.id} className="ms-fp-mobile-card">
            <div className="ms-fp-mobile-media">
              <img src={project.image} alt={project.title} loading="lazy" />
              <span className="ms-fp-badge">{project.id} / 03</span>
            </div>
            <div className="ms-fp-mobile-body">
              <span className="ms-fp-scope">{project.scope}</span>
              <h3 className="ms-fp-active-title">{project.title}</h3>
              <p className="ms-fp-summary">{project.summary}</p>
              <a href={project.href} className="ms-sec-link">
                VIEW CASE STUDY ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
