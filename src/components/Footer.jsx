import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import mindshiftLogo from '../assets/mindshift-logo.png'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  'HOME',
  'WORK',
  'SERVICES',
  'STUDIOS',
  'ABOUT',
  'PERSPECTIVES',
  'CAREERS',
  'CONTACT',
]

const CONNECT_LINKS = ['NEW BUSINESS', 'CAREERS', 'PRESS & PUBLISHING']

const SOCIAL_LINKS = [
  {
    label: 'INSTAGRAM',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'FACEBOOK',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M14 8h2.5V4.5H14c-2.5 0-4 1.5-4 4V11H7.5v3.5H10v5h3.5v-5H16l.5-3.5h-3V8.5c0-.3.2-.5.5-.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'YOUTUBE',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <polygon points="10,9 16,12 10,15" fill="currentColor" />
      </svg>
    ),
  },
]

const LEGAL_LINKS = ['PRIVACY POLICY', 'TERMS & CONDITIONS', 'ACCESSIBILITY']

export default function Footer() {
  const stageRef = useRef(null)
  const footerRef = useRef(null)
  const bgRef = useRef(null)
  const wordmarkRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const footer = footerRef.current
    const bg = bgRef.current
    const wordmark = wordmarkRef.current
    if (!stage || !footer || !bg) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: 'top 35%',
          end: 'bottom bottom',
          scrub: 1.1,
        },
      })

      tl.fromTo(
        bg,
        { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        { clipPath: 'inset(24px 36px 20px 36px round 32px)', ease: 'none' },
        0,
      )
      if (wordmark) {
        tl.fromTo(
          wordmark,
          { y: 28 },
          { y: 0, ease: 'none' },
          0,
        )
      }
    }, stageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={stageRef} className="ms-footer-stage">
      <footer ref={footerRef} className="ms-footer">
        <div ref={bgRef} className="ms-footer-bg" aria-hidden="true" />
        <div className="ms-footer-main">
          <div className="ms-footer-top">
            <motion.div
              className="ms-footer-pitch"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ms-footer-eyebrow">
                INSIGHTFUL INTEGRATED OUTREACH.
              </span>
              <h2 className="ms-footer-headline">
                <span className="ms-footer-line">
                  EVERY BRAND HAS A <em>PERCEPTION</em>.
                </span>
                <span className="ms-footer-line">
                  EVERY PERCEPTION CAN <em>SHIFT</em>.
                </span>
              </h2>
              <p className="ms-footer-copy">
                We bring together strategic intelligence, creative distinction
                and integrated execution to shape how the world sees and
                experiences hospitality brands.
              </p>
              <motion.a
                href="#contact"
                className="ms-footer-cta"
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              >
                LET&apos;S CREATE A SHIFT ↗
              </motion.a>
            </motion.div>

            <motion.div
              className="ms-footer-columns"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="ms-footer-col">
                <h3 className="ms-footer-heading">NAVIGATION</h3>
                <ul className="ms-footer-list">
                  {NAV_LINKS.map((item) => (
                    <li key={item}>
                      <a href={`#${item.toLowerCase()}`}>{item}</a>
                    </li>
                  ))}
                </ul>
              </div>

            
              <div className="ms-footer-col ms-footer-social-col">
                <h3 className="ms-footer-heading">FOLLOW US</h3>
                <ul className="ms-footer-social-list">
                  {SOCIAL_LINKS.map((item) => (
                    <li key={item.label}>
                      <motion.a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="ms-social-tile"
                        aria-label={item.label}
                        title={item.label}
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      >
                        {item.icon}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="ms-footer-brand-row"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div ref={wordmarkRef} className="ms-footer-wordmark">
              <img
                src={mindshiftLogo}
                alt="MindShift Interactive — Insightful Integrated Outreach"
                className="ms-footer-logo"
              />
            </div>
            <p className="ms-footer-closing">BUILT TO SHIFT PERSPECTIVES.</p>
          </motion.div>
        </div>

        <div className="ms-footer-bottom">
          <div className="ms-footer-bottom-inner">
            <div className="ms-footer-legal">
              {LEGAL_LINKS.map((item, idx) => (
                <span key={item} className="ms-footer-legal-item">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <a href={`#${item.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                    {item}
                  </a>
                </span>
              ))}
            </div>
            <p className="ms-footer-copyright">
              © 2026 MINDSHIFT INTERACTIVE. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
