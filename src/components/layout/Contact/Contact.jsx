import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiCode, FiGlobe } from 'react-icons/fi'
import { SectionTitle, Card, Button } from '../../common'
import useScrollReveal from '../../../hooks/useScrollReveal'
import { personal } from '../../../utils/resumeData'
import './Contact.css'

const contactLinks = [
  { icon: FiMail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: FiPhone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}` },
  { icon: FiGithub, label: 'GitHub', value: 'View profile', href: personal.github },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'View profile', href: personal.linkedin },
  { icon: FiCode, label: 'LeetCode', value: 'View profile', href: personal.leetcode },
  { icon: FiGlobe, label: 'Portfolio', value: 'View site', href: personal.portfolio },
]

export default function Contact() {
  const [ref, isInView] = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Replace with real submission logic (e.g. an email API or form service).
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section contact section--alt">
      <div className="container">
        <SectionTitle eyebrow="Contact" title="Let's work together" align="center" />

        <div ref={ref} className="contact__grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Card className="contact__info-card">
              <h3 className="contact__info-title">Get in touch</h3>
              <ul className="contact__links">
                {contactLinks.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a href={href} className="contact__link" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                      <span className="contact__link-icon">
                        <Icon size={17} />
                      </span>
                      <span>
                        <span className="contact__link-label">{label}</span>
                        <span className="contact__link-value">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="contact__form-card">
              {submitted ? (
                <div className="contact__success">
                  <p>Thanks for reaching out — I'll reply soon.</p>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit}>
                  <div className="contact__field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="4" required value={form.message} onChange={handleChange} placeholder="Tell me about your opportunity" />
                  </div>
                  <Button type="submit" variant="primary">Send Message</Button>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
