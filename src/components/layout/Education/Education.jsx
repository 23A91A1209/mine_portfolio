import { motion } from 'framer-motion'
import { SectionTitle, Card, Badge } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { education } from '../../../utils/resumeData'
import './Education.css'

export default function Education() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="education" className="section education section--alt">
      <div className="container">
        <SectionTitle eyebrow="Education" title="Academic background" />

        <div ref={ref} className="education__timeline">
          {education.map((item, i) => (
            <motion.div
              key={item.institution}
              className="education__item"
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="education__marker">
                <div className="education__dot" />
                <div className="education__line" />
              </div>

              <Card className="education__card">
                <div className="education__card-header">
                  <div>
                    <h3 className="education__institution">{item.institution}</h3>
                    <p className="education__degree">{item.degree}</p>
                  </div>
                  <span className="education__duration">{item.duration}</span>
                </div>

                <div className="education__badges">
                  <Badge variant="success">CGPA: {item.cgpa}</Badge>
                  {item.achievements.map((a) => (
                    <Badge key={a}>{a}</Badge>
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
