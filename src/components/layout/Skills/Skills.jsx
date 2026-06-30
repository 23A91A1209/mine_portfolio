import { motion } from 'framer-motion'
import {
  FiCode, FiLayout, FiServer, FiCpu, FiTool,
} from 'react-icons/fi'
import { HiOutlineSparkles } from 'react-icons/hi2'
import { SectionTitle, Card, Badge } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { skillCategories } from '../../../utils/resumeData'
import './Skills.css'

const iconMap = {
  code: FiCode,
  layout: FiLayout,
  server: FiServer,
  cpu: FiCpu,
  sparkles: HiOutlineSparkles,
  tool: FiTool,
}

export default function Skills() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="skills" className="section skills section--alt">
      <div className="container">
        <SectionTitle eyebrow="Skills" title="Tools & technologies I work with" />

        <div ref={ref} className="skills__grid">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || FiTool
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                style={{ height: '100%' }}
              >
                <Card className="skills__card">
                  <div className="skills__card-header">
                    <span className="skills__icon">
                      <Icon size={18} />
                    </span>
                    <h3 className="skills__category">{cat.category}</h3>
                  </div>
                  <div className="skills__badges">
                    {cat.skills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
