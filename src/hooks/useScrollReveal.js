import { useRef } from 'react'
import { useInView } from 'framer-motion'

/**
 * Returns a ref and a boolean indicating whether the element is in view.
 * Used to trigger scroll-reveal animations once per element.
 */
export default function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-80px 0px -80px 0px',
    ...options,
  })
  return [ref, isInView]
}
