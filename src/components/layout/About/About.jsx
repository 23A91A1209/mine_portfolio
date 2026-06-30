import { motion } from 'framer-motion'
import { SectionTitle, Card } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { careerObjective, strengths } from '../../../utils/resumeData'
import './About.css'

export default function About() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionTitle eyebrow="About Me" title="A bit about my journey" />

        <motion.p
          className="about__objective"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {careerObjective}
        </motion.p>

        <div ref={ref} className="about__grid">
          {strengths.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <Card>
                <h3 className="about__card-title">{item.title}</h3>
                <p className="about__card-desc">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
