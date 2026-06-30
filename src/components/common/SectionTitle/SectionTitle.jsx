import { motion } from 'framer-motion'
import useScrollReveal from '../../../hooks/useScrollReveal'
import './SectionTitle.css'

/**
 * Consistent section heading with eyebrow label, title, and optional subtitle.
 */
export default function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  const [ref, isInView] = useScrollReveal()

  return (
    <div ref={ref} className={`section-title section-title--${align}`}>
      <motion.span
        className="section-title__eyebrow"
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        className="section-title__heading"
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="section-title__subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
