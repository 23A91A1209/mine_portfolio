import { motion } from 'framer-motion'
import './Card.css'

/**
 * Reusable elevated card. Pass `hover` to enable a hover-elevation effect.
 */
export default function Card({ children, hover = true, className = '', as = 'div' }) {
  const Component = motion[as] || motion.div

  return (
    <Component
      className={`card ${hover ? 'card--hover' : ''} ${className}`}
      whileHover={hover ? { y: -6, boxShadow: '0 0 0 1px rgba(59,130,246,0.25), 0 20px 48px rgba(0,0,0,0.4)' } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </Component>
  )
}
