import { useEffect, useState } from 'react'
import mindshiftLogo from '../assets/mindshift-logo.png'

export default function Header({ menuOpen, onToggleMenu }) {
  const [contactOpen, setContactOpen] = useState(false)
  const [belowHero, setBelowHero] = useState(false)

  useEffect(() => {
    function onScroll() {
      const hero = document.getElementById('wheelBanner')
      if (hero) {
        setBelowHero(hero.getBoundingClientRect().bottom <= 84)
      } else {
        setBelowHero(window.scrollY > window.innerHeight * 0.8)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className={`ms-header ${belowHero ? 'is-below-hero' : ''}`}>
      <div className="ms-header-inner">
        <div className="ms-header-left">
          <button
            type="button"
            className="ms-menu-trigger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            <span />
            <span />
            <span />
          </button>

          <div
            className="ms-contact-dropdown"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <button
              type="button"
              className="ms-header-link"
              aria-expanded={contactOpen}
              onClick={() => setContactOpen((prev) => !prev)}
            >
              Contact
              <span className="ms-caret" aria-hidden="true">
                ▾
              </span>
            </button>

            {contactOpen && (
              <ul className="ms-dropdown-menu">
                <li>
                  <a href="mailto:hello@mindshift.interactive">
                    hello@mindshift.interactive
                  </a>
                </li>
                <li>
                  <a href="#contact">New Business</a>
                </li>
                <li>
                  <a href="#careers">Careers</a>
                </li>
              </ul>
            )}
          </div>
        </div>

        <a
          href="#top"
          className="ms-header-logo-link"
          aria-label="MindShift Interactive Home"
        >
          <img
            src={mindshiftLogo}
            alt="MindShift Interactive"
            className="ms-header-logo"
          />
        </a>

        <div className="ms-header-right">
          <a href="#contact" className="ms-header-cta">
            Let&apos;s Create a Shift
          </a>
        </div>
      </div>
    </header>
  )
}
