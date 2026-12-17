import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import mindshiftLogo from '../assets/mindshift-logo.png'

const ALL_LINKS = [
  { num: '01', label: 'HOME', href: '#top' },
  { num: '02', label: 'WORK', href: '#work' },
  { num: '03', label: 'SERVICES', href: '#services' },
  { num: '04', label: 'STUDIOS', href: '#studios' },
  { num: '05', label: 'ABOUT', href: '#about' },
  { num: '06', label: 'PERSPECTIVES', href: '#perspectives' },
  { num: '07', label: 'CAREERS', href: '#careers' },
  { num: '08', label: 'CONTACT', href: '#contact' },
]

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

export default function SplitMenu({ isOpen, onClose }) {
  const rootRef = useRef(null)
  const leftPanelRef = useRef(null)
  const rightPanelRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const leftPanel = leftPanelRef.current
    const rightPanel = rightPanelRef.current
    if (!root || !leftPanel || !rightPanel) return

    const ctx = gsap.context(() => {
      const revealItems = root.querySelectorAll('.ms-split-reveal')

      gsap.set(root, { autoAlpha: 0, pointerEvents: 'none' })
      gsap.set(leftPanel, { xPercent: -100 })
      gsap.set(rightPanel, { xPercent: 100 })
      gsap.set(revealItems, { y: 40, opacity: 0 })

      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => {
          gsap.set(root, { autoAlpha: 0, pointerEvents: 'none' })
        },
      })

      tl.set(root, { autoAlpha: 1, pointerEvents: 'auto' }, 0)
        .to(
          [leftPanel, rightPanel],
          {
            xPercent: 0,
            duration: 0.95,
            ease: 'power3.inOut',
          },
          0,
        )
        .to(
          revealItems,
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.065,
            ease: 'power3.out',
          },
          0.42,
        )

      timelineRef.current = tl
    }, rootRef)

    return () => {
      ctx.revert()
      timelineRef.current = null
    }
  }, [])

  useEffect(() => {
    const tl = timelineRef.current
    if (!tl) return

    if (isOpen) {
      tl.play()
    } else if (tl.progress() > 0) {
      tl.reverse()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <div
      ref={rootRef}
      className="ms-split-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!isOpen}
    >
      <div ref={leftPanelRef} className="ms-split-panel ms-split-left">
        <div className="ms-split-top">
          <div className="ms-reveal-mask">
          
          </div>
        </div>

        <div className="ms-split-brand-center">
          <div className="ms-reveal-mask">
            <img
              src={mindshiftLogo}
              alt="MindShift Interactive"
              className="ms-split-logo-lg ms-split-reveal"
            />
          </div>

          <div className="ms-split-social-row">
            {SOCIAL_LINKS.map((item) => (
              <div key={item.label} className="ms-reveal-mask">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="ms-split-social-icon ms-split-reveal"
                  aria-label={item.label}
                  title={item.label}
                >
                  {item.icon}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="ms-split-bottom">
          <div className="ms-reveal-mask">
            <p className="ms-split-tagline ms-split-reveal">
              BUILT TO SHIFT PERSPECTIVES.
            </p>
          </div>
        </div>
      </div>

      <div ref={rightPanelRef} className="ms-split-panel ms-split-right">
        <div className="ms-split-right-top">
          <div className="ms-reveal-mask">
            <span className="ms-split-eyebrow ms-split-reveal">
              NAVIGATION
            </span>
          </div>
          <button
            type="button"
            className="ms-split-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            CLOSE ✕
          </button>
        </div>

        <nav aria-label="Primary navigation">
          <ul className="ms-split-nav">
            {ALL_LINKS.map((item) => (
              <li key={item.num} className="ms-reveal-mask">
                <a
                  href={item.href}
                  className="ms-split-link ms-split-reveal"
                  onClick={onClose}
                >
                  <span className="ms-split-num">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-split-bottom">
          <div className="ms-reveal-mask">
            <a
              href="mailto:hello@mindshift.interactive"
              className="ms-split-social-link ms-split-reveal"
            >
              hello@mindshift.interactive ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
