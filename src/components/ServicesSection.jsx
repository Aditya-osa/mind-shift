import { motion } from 'framer-motion'
import { SERVICES_LIST } from '../data/homeSectionsData.js'

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="ms-sec ms-container"
      aria-label="Services"
    >
      <div className="ms-sec-head">
        <div className="ms-sec-head-copy">
          <span className="ms-sec-eyebrow">WHAT WE DO</span>
          <h2 className="ms-sec-title">
            Thinking strategically. Creating distinctively. Connecting
            meaningfully.
          </h2>
          <p className="ms-sec-desc">
            We bring insight, creativity and execution together to help
            hospitality brands build meaningful connections with their
            audiences.
          </p>
        </div>
      </div>

      <div className="ms-srv-grid">
        {SERVICES_LIST.map((service, idx) => (
          <motion.article
            key={service.num}
            className="ms-srv-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div>
              <span className="ms-srv-num">{service.num}</span>
              <h3 className="ms-srv-title">{service.title}</h3>
              <p className="ms-srv-desc">{service.description}</p>
              <a href="#contact" className="ms-sec-link">
                EXPLORE SERVICE ↗
              </a>
            </div>
            <div className="ms-srv-thumb">
              <img src={service.image} alt={service.title} loading="lazy" />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
