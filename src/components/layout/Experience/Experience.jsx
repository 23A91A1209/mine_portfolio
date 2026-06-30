import { motion } from 'framer-motion'
import { SectionTitle, Card, Badge } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { experience } from '../../../utils/resumeData'
import './Experience.css'

export default function Experience() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionTitle eyebrow="Experience" title="Where I've worked" />

        <div ref={ref} className="experience__timeline">
          {experience.map((item, i) => (
            <motion.div
              key={item.role}
              className="experience__item"
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="experience__marker">
                <div className="experience__logo-placeholder">
                  {item.organization.charAt(0)}
                </div>
                <div className="experience__line" />
              </div>

              <Card className="experience__card">
                <div className="experience__card-header">
                  <div>
                    <h3 className="experience__role">{item.role}</h3>
                    <p className="experience__org">{item.organization}</p>
                  </div>
                  <span className="experience__duration">{item.duration}</span>
                </div>

                <ul className="experience__achievements">
                  {item.achievements.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="experience__badges">
                  {item.technologies.map((tech) => (
                    <Badge key={tech} variant="accent">{tech}</Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
