import './Badge.css'

/**
 * Small rounded pill badge for skills, tech stacks, credentials.
 * variant: 'default' | 'accent' | 'success'
 */
export default function Badge({ children, variant = 'default' }) {
  return <span className={`badge badge--${variant}`}>{children}</span>
}
