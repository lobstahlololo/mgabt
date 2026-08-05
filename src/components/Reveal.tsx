import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  delay?: number
  /** Direction the element travels in from — 'up' (default), 'down', 'left', 'right', 'zoom', or 'blur'. */
  from?: 'up' | 'down' | 'left' | 'right' | 'zoom' | 'blur'
  className?: string
}

const hiddenTransform: Record<NonNullable<RevealProps['from']>, string> = {
  up: 'translate3d(0, 2.5rem, 0)',
  down: 'translate3d(0, -2.5rem, 0)',
  left: 'translate3d(2.5rem, 0, 0)',
  right: 'translate3d(-2.5rem, 0, 0)',
  zoom: 'scale(0.9)',
  blur: 'translate3d(0, 1.25rem, 0)',
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

export default function Reveal({ children, delay = 0, from = 'up', className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const el = ref.current
    if (!el) return
    if (mq.matches) {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const visible = reduced || shown

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          transform: visible ? 'none' : hiddenTransform[from],
          opacity: visible ? 1 : 0,
          filter: visible || from !== 'blur' ? 'blur(0px)' : 'blur(10px)',
          transition: `transform 750ms ${EASE}, opacity 750ms ease, filter 750ms ease`,
          transitionDelay: `${delay}ms`,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  )
}
