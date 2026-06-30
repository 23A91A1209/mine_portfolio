import { useEffect, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { useRef } from 'react'
import './Counter.css'

/**
 * Animated number counter that counts up once it enters the viewport.
 */
export default function Counter({ value, suffix = '', prefix = '', decimals = 0, label, display }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(latest),
    })
    return () => controls.stop()
  }, [isInView, value])

  return (
    <motion.div
      ref={ref}
      className="counter"
      initial={{ opacity: 0, y: 14 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <div className="counter__value">
        {display ? display : `${prefix}${displayValue.toFixed(decimals)}${suffix}`}
      </div>
      {label && <div className="counter__label">{label}</div>}
    </motion.div>
  )
}
