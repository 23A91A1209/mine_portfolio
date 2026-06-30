import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { SectionTitle, Card, Badge, Button } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { projects } from '../../../utils/resumeData'
import './Projects.css'

export default function Projects() {
  const [ref, isInView] = useScrollReveal()

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionTitle eyebrow="Projects" title="Things I've built" />

        <div ref={ref} className="projects__grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="project-card">
                {project.image ? (
  <img src={project.image} alt={project.title} className="project-card__image" />
) : (
  <div className="project-card__image-placeholder">
    <span>{project.title}</span>
  </div>
)}

                <div className="project-card__body">
                  <div className="project-card__heading">
                    <h3 className="project-card__title">{project.title}</h3>
                    <span className="project-card__duration">{project.duration}</span>
                  </div>
                  <p className="project-card__subtitle">{project.subtitle}</p>
                  <p className="project-card__desc">{project.description}</p>

                  <ul className="project-card__features">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <div className="project-card__badges">
                    {project.techStack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <Button variant="secondary" href={project.github} icon={<FiGithub />}>
                      GitHub
                    </Button>
                    {project.demo && (
                      <Button variant="ghost" href={project.demo} icon={<FiExternalLink />}>
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
