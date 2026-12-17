import { motion } from 'framer-motion'
import wheel1 from '../assets/wheel/wheel-1.jpg'
import wheel2 from '../assets/wheel/wheel-2.jpg'
import wheel3 from '../assets/wheel/wheel-3.jpg'

const PROJECTS = [
  {
    id: '01',
    title: 'Aurelia Sanctuary, Karjat',
    scope: 'Brand Architecture & Digital Flagship',
    summary:
      'Repositioned a secluded riverside estate into a sought-after wellness destination through narrative-led booking flows.',
    image: wheel1,
    href: '#work',
  },
  {
    id: '02',
    title: 'Vana Table & Cellar',
    scope: 'Identity System & Integrated Launch',
    summary:
      'Crafted an editorial dining identity and launch campaign uniting culinary heritage with contemporary table culture.',
    image: wheel2,
    href: '#work',
  },
  {
    id: '03',
    title: 'Kora Coastal Collective',
    scope: 'Experiential Positioning & Film',
    summary:
      'Built a cohesive multi-property perception shift across film, digital touchpoints, and on-property guest rituals.',
    image: wheel3,
    href: '#work',
  },
]

export default function FeaturedProjects() {
  return (
    <section
      id="work"
      className="ms-projects-section ms-container"
      aria-label="Featured Projects"
    >
      <div className="ms-projects-header">
        <div>
          <span className="ms-projects-eyebrow">02 / FEATURED PROJECTS</span>
          <h2 className="ms-projects-title">
            Selected shifts in <em>hospitality.</em>
          </h2>
        </div>
        <a href="#contact" className="ms-projects-all">
          VIEW ALL WORK ↗
        </a>
      </div>

      <div className="ms-projects-grid">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            className="ms-project-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <a href={project.href} className="ms-project-link">
              <div className="ms-project-media">
                <img
                  src={project.image}
                  alt={project.title}
                  className="ms-project-img"
                  loading="lazy"
                />
                <span className="ms-project-num">{project.id}</span>
              </div>

              <div className="ms-project-body">
                <span className="ms-project-scope">{project.scope}</span>
                <h3 className="ms-project-title">{project.title}</h3>
                <p className="ms-project-desc">{project.summary}</p>
                <span className="ms-project-cta">EXPLORE CASE ↗</span>
              </div>
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
