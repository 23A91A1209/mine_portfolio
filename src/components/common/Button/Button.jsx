import './Button.css'

/**
 * Reusable button.
 * variant: 'primary' | 'secondary' | 'ghost'
 * as: 'button' | 'a'
 */
export default function Button({
  children,
  variant = 'primary',
  icon = null,
  href,
  onClick,
  type = 'button',
  ariaLabel,
}) {
  const className = `btn btn--${variant}`

  if (href) {
    return (
      <a
        className={className}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {icon && <span className="btn__icon">{icon}</span>}
        {children}
      </a>
    )
  }

  return (
    <button className={className} onClick={onClick} type={type} aria-label={ariaLabel}>
      {icon && <span className="btn__icon">{icon}</span>}
      {children}
    </button>
  )
}
