import { useEffect, useState } from 'react'

const links = [
  { href: '#top', label: 'About' },
  { href: '#why', label: 'Science' },
  { href: '#how', label: 'How It Works' },
  { href: '#what', label: 'What You Get' },
  { href: '#cta', label: 'Reach Us' },
]

function LeafMark({ light }: { light: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <path
        d="M27 4C14.6 4 6 12 6 24.3c0 1.2.1 2.3.4 3.4C17.5 25 25.3 17.8 27 4Z"
        fill={light ? '#ffffff' : '#5b7a5c'}
      />
      <path
        d="M6.5 27.4c4.8-3.8 9.3-6.6 15-7.6"
        stroke={light ? '#0a0a0a' : '#f1ecdd'}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export default function Nav() {
  const [overHero, setOverHero] = useState(true)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight - 96)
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
        overHero ? 'bg-transparent' : 'bg-paper/85 backdrop-blur-md'
      }`}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-6">
        <a href="#top" aria-label="MicroGrow home" className="transition-opacity hover:opacity-80">
          <LeafMark light={overHero} />
        </a>

        {/* Desktop center pill nav */}
        <nav className="liquid-glass absolute left-1/2 top-4 hidden -translate-x-1/2 items-center gap-1 rounded-full p-1.5 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                overHero ? 'text-white/70 hover:text-white' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all md:flex ${
              overHero ? 'liquid-glass text-white' : 'bg-soil text-cream hover:bg-moss-deep'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
            Start Your Yard
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full transition-colors md:hidden ${
              overHero ? 'liquid-glass' : 'border border-ink/15 bg-paper/60'
            }`}
          >
            <span
              className={`h-[1.5px] w-5 transition-colors ${overHero ? 'bg-white' : 'bg-ink'}`}
              aria-hidden="true"
            />
            <span
              className={`h-[1.5px] w-3.5 transition-colors ${overHero ? 'bg-white' : 'bg-ink'}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 top-0 z-[55] flex flex-col bg-[#0a0a0a] px-6 pb-10 pt-6 transition-opacity duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <LeafMark light />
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
              className={`text-3xl font-medium text-white/90 transition-all duration-500 sm:text-4xl ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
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
