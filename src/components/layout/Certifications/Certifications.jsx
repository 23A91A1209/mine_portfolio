import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { SectionTitle, Card, Badge } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { certifications } from '../../../utils/resumeData'
import './Certifications.css'

export default function Certifications() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <SectionTitle eyebrow="Certifications" title="Credentials I've earned" />

        <div ref={ref} className="certifications__grid">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.06 }}
               style={{ height: '100%' }}
            >
              <Card className="cert-card">
                <div className="cert-card__icon">
                  <FiAward size={20} />
                </div>
                <h3 className="cert-card__name">{cert.name}</h3>
                <p className="cert-card__org">{cert.org}</p>
                <div className="cert-card__footer">
                  <Badge variant="accent">{cert.year}</Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
