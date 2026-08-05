import { useEffect, useState } from 'react'

/** Thin moss-green bar under the top edge that fills as the page scrolls. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement
        const max = doc.scrollHeight - window.innerHeight
        setProgress(max > 0 ? window.scrollY / max : 0)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]" aria-hidden="true">
      <div
        className="h-full origin-left bg-gradient-to-r from-moss-deep via-moss to-moss shadow-[0_0_12px_rgba(102,194,115,0.45)]"
        style={{ transform: `scaleX(${progress})`, willChange: 'transform' }}
      />
    </div>
  )
}
