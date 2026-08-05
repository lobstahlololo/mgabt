import { useEffect, useState } from 'react'

const links = [
  { href: '#top', label: 'About' },
  { href: '#why', label: 'Science' },
  { href: '#how', label: 'How It Works' },
  { href: '#what', label: 'What You Get' },
  { href: '#cta', label: 'Reach Us' },
]

function LeafMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <path d="M27 4C14.6 4 6 12 6 24.3c0 1.2.1 2.3.4 3.4C17.5 25 25.3 17.8 27 4Z" fill="#ffffff" />
      <path
        d="M6.5 27.4c4.8-3.8 9.3-6.6 15-7.6"
        stroke="#0a0a0a"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#top')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // Track which section is currently in view for the pill's active state
      let current = '#top'
      for (const l of links) {
        const el = document.getElementById(l.href.slice(1))
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = l.href
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-solid' : 'bg-transparent'
      }`}
    >
      <div
        className={`grid grid-cols-[1fr_auto_1fr] items-center px-5 transition-all duration-300 sm:px-6 ${
          scrolled ? 'py-3' : 'py-4'
        }`}
      >
        <a href="#top" aria-label="MicroGrow home" className="justify-self-start transition-opacity hover:opacity-80">
          <LeafMark />
        </a>

        {/* Desktop center pill nav — sits in the grid's auto track, so it stays dead-center and can never overlap the CTA */}
        <nav className="liquid-glass hidden items-center gap-1 rounded-full p-1.5 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === l.href
                  ? 'bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                  : 'text-white/70 hover:bg-white/[0.07] hover:text-white active:scale-[0.97]'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a
            href="https://garden-thing.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:opacity-90 active:scale-[0.98] lg:flex"
          >
            <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
            Start Your Yard
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="liquid-glass flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full lg:hidden"
          >
            <span className="h-[1.5px] w-5 bg-white" aria-hidden="true" />
            <span className="h-[1.5px] w-3.5 bg-white" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 top-0 z-[55] flex flex-col bg-[linear-gradient(180deg,#0a0a0a_0%,#0c0f0a_100%)] px-6 pb-10 pt-6 transition-opacity duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <LeafMark />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="liquid-glass relative flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              transform: open ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.8)',
              transition: 'transform 0.5s cubic-bezier(0.77, 0, 0.18, 1)',
            }}
          >
            <span className="absolute h-[1.5px] w-4 rotate-45 bg-white" aria-hidden="true" />
            <span className="absolute h-[1.5px] w-4 -rotate-45 bg-white" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-16 flex flex-col items-center gap-7">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open ? `${100 + i * 60}ms` : '0ms',
                transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.18, 1)',
              }}
              className={`text-3xl font-medium transition-all duration-500 hover:text-moss sm:text-4xl ${
                active === l.href ? 'text-moss' : 'text-white/90'
              } ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="https://garden-thing.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          style={{ transitionDelay: open ? '430ms' : '0ms' }}
          className={`liquid-glass mt-auto flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-medium text-white transition-all duration-500 ${
            open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
          Start Your Yard
        </a>
      </div>
    </header>
  )
}
