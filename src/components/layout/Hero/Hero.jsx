import profilePhoto from '../../../assets/profile.jpeg'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi'
import {
  SiReact, SiNodedotjs, SiJavascript, SiMongodb,
} from 'react-icons/si'
import { Button, Counter } from '../../common'
import { personal, stats } from '../../../utils/resumeData'
import './Hero.css'

const socials = [
  { icon: FiGithub, href: personal.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: FiCode, href: personal.leetcode, label: 'LeetCode' },
]

const floatingIcons = [
  { Icon: SiReact, className: 'hero__float hero__float--1' },
  { Icon: SiNodedotjs, className: 'hero__float hero__float--2' },
  { Icon: SiJavascript, className: 'hero__float hero__float--3' },
  { Icon: SiMongodb, className: 'hero__float hero__float--4' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <motion.p
            className="hero__greeting"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {personal.name}
          </motion.h1>

          <motion.h2
            className="hero__title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            {personal.title}
          </motion.h2>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            {personal.summary}
          </motion.p>

          <motion.div
            className="hero__cta-group"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            <Button variant="primary" href={personal.resumeFile}>
              Download Resume
            </Button>
            <Button variant="secondary" href="#contact">
              Contact
            </Button>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="hero__social-icon"
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="hero__photo-wrap">
            <motion.div
              className="hero__gradient-ring"
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
            <div className="hero__photo-ring">
              <img src={profilePhoto} alt="Chilakapati Mounika" className="hero__photo-img" />
            </div>

            {floatingIcons.map(({ Icon, className }, i) => (
              <motion.div
                key={i}
                className={className}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.6 + i * 0.1 },
                  y: { duration: 3.4 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 },
                }}
              >
                <Icon size={20} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero__stats"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="container hero__stats-grid">
          {stats.map((stat) => (
            <Counter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              decimals={stat.isDecimal ? 2 : 0}
              label={stat.label}
              display={stat.display}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
