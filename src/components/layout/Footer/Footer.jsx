import { FiGithub, FiLinkedin, FiCode, FiMail } from 'react-icons/fi'
import { navLinks, personal } from '../../../utils/resumeData'
import './Footer.css'

const socials = [
  { icon: FiGithub, href: personal.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personal.linkedin, label: 'LinkedIn' },
  { icon: FiCode, href: personal.leetcode, label: 'LeetCode' },
  { icon: FiMail, href: `mailto:${personal.email}`, label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="footer__logo">
          {personal.name}
        </a>

        <nav className="footer__nav" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="footer__social-icon"
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} {personal.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
