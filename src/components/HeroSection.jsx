import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import wheel1 from '../assets/wheel/wheel-1.jpg'
import wheel2 from '../assets/wheel/wheel-2.jpg'
import wheel3 from '../assets/wheel/wheel-3.jpg'
import wheel4 from '../assets/wheel/wheel-4.jpg'

gsap.registerPlugin(ScrollTrigger)

const WHEEL_CARDS = [
  { src: wheel1, alt: 'Brand Strategy & Positioning' },
  { src: wheel2, alt: 'Hospitality Experience Design' },
  { src: wheel3, alt: 'Integrated Campaign Outreach' },
  { src: wheel4, alt: 'Creative Direction & Identity' },
  { src: wheel1, alt: 'Digital Storytelling' },
  { src: wheel2, alt: 'Editorial & Cultural Curation' },
  { src: wheel3, alt: 'Strategic Intelligence' },
  { src: wheel4, alt: 'Perception Architecture' },
]

function getWheelRadius() {
  const rawVal = getComputedStyle(document.documentElement)
    .getPropertyValue('--wheel-radius')
    .trim()
  const parsed = parseFloat(rawVal)
  if (!Number.isNaN(parsed) && parsed > 0) return parsed

  const w = window.innerWidth
  if (w <= 360) return 96
  if (w <= 480) return 118
  if (w <= 640) return 140
  if (w <= 991) return 165
  if (w <= 1199) return 205
  if (w <= 1400) return 250
  return 275
}

function layoutWheelCards(cards) {
  const radius = getWheelRadius()
  const angleStep = 360 / cards.length

  cards.forEach((card, i) => {
    const angleDeg = i * angleStep - 90
    const angleRad = (angleDeg * Math.PI) / 180
    gsap.set(card, {
      x: radius * Math.cos(angleRad),
      y: radius * Math.sin(angleRad),
      rotation: 0,
      force3D: true,
    })
  })
}

export default function HeroSection() {
  const sectionRef = useRef(null)
  const wheelRef = useRef(null)
  const watermarkRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const wheel = wheelRef.current
    if (!section || !wheel) return

    const cards = Array.from(wheel.querySelectorAll('.gallery-image-card'))
    if (!cards.length) return

    const ctx = gsap.context(() => {
      layoutWheelCards(cards)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 86px',
          end: '+=2200',
          pin: true,
          pinType: 'transform',
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.to(wheel, { rotation: 120, ease: 'none' }, 0)
      tl.to(cards, { rotation: -120, ease: 'none' }, 0)
      tl.fromTo(
        wheel,
        { scale: 0.88 },
        { scale: 1.06, ease: 'power2.out' },
        0,
      )
      if (watermarkRef.current) {
        tl.to(watermarkRef.current, { x: -45, ease: 'none' }, 0)
      }
    }, sectionRef)

    let resizeTimer = null
    function handleResize() {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        layoutWheelCards(cards)
        ScrollTrigger.refresh()
      }, 150)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="wheel-banner-section"
      id="wheelBanner"
      aria-label="MindShift Interactive Showcase"
    >
      <div className="wheel-banner-stage">
        <div
          ref={watermarkRef}
          className="wheel-banner-watermark"
          aria-hidden="true"
        >
          MINDSHIFT
        </div>

        <div className="wheel-banner-content">
          <span className="khil-hero-eyebrow-tag">
            INSIGHTFUL INTEGRATED OUTREACH.
          </span>
          <h1 className="wheel-banner-heading">
            <span className="hero-heading-line">
              Every Brand <span className="hero-heading-accent">Has a</span>
            </span>
            <span className="hero-heading-line">Perception.</span>
            <span className="hero-heading-line">
              Every Perception{' '}
              <span className="hero-heading-accent">Can Shift.</span>
            </span>
          </h1>
          <p className="wheel-banner-desc">
            We bring together strategic intelligence, creative distinction and
            integrated execution to shape how the world sees and experiences
            hospitality brands.
          </p>
     
        </div>

        <div className="wheel-orbit-wrapper">
          <div className="gallery-wheel-orbit-ring" aria-hidden="true" />
          <div ref={wheelRef} className="gallery-circle-wheel">
            {WHEEL_CARDS.map((card, idx) => (
              <div
                key={`${card.alt}-${idx}`}
                className={`gallery-image-card slot-0${idx + 1}`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  className="gallery-image"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
