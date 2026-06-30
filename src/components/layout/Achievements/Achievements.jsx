import { motion } from 'framer-motion'
import { FiCode, FiUsers, FiTrendingUp, FiBookOpen } from 'react-icons/fi'
import { SectionTitle, Card, Counter } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { achievements } from '../../../utils/resumeData'
import './Achievements.css'

const icons = [FiCode, FiUsers, FiTrendingUp, FiBookOpen]

export default function Achievements() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <SectionTitle eyebrow="Achievements" title="Milestones along the way" />

        <div ref={ref} className="achievements__grid">
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                style={{ height: '100%' }}
              >
                <Card className="achievement-card">
                  <div className="achievement-card__icon">
                    <Icon size={18} />
                  </div>
                  <div className="achievement-card__counter-slot">
                    {typeof item.value === 'number' && (
                      <Counter value={item.value} suffix={item.suffix} />
                    )}
                  </div>
                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
