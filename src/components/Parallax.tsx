import { useEffect, useRef, type ReactNode } from 'react'

type ParallaxProps = {
  children: ReactNode
  /** How strongly the element drifts relative to scroll — 0.05–0.12 is a gentle lift. */
  speed?: number
  className?: string
}

/** Drifts its children vertically as the page scrolls, creating a soft parallax for decorative layers. */
export default function Parallax({ children, speed = 0.08, className = '' }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => {
      const rect = el.getBoundingClientRect()
      const delta = rect.top + rect.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${delta * speed}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [speed])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}
