import { motion } from 'framer-motion'

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="ms-cta-sec ms-container"
      aria-label="Start a Conversation"
    >
      <motion.div
        className="ms-cta-inner"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="ms-sec-eyebrow">START A CONVERSATION</span>
        <p className="ms-cta-support">
          HAVE A PROJECT IN MIND? WE&apos;D LOVE TO HEAR ABOUT IT.
        </p>
        <h2 className="ms-cta-title">Ready to shift perspectives?</h2>
        <p className="ms-cta-desc">
          Have a new idea, a fresh challenge or a brand ready for its next
          chapter? Let&apos;s make something meaningful together.
        </p>
        <a href="mailto:hello@mindshift.interactive" className="ms-btn-light">
          LET&apos;S TALK ↗
        </a>
      </motion.div>
    </section>
  )
}
