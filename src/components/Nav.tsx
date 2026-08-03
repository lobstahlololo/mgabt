import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { href: '#why', label: 'Why micro-climate' },
  { href: '#how', label: 'How it works' },
  { href: '#what', label: 'What you get' },
]

function LeafMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M27 4C14.6 4 6 12 6 24.3c0 1.2.1 2.3.4 3.4C17.5 25 25.3 17.8 27 4Z" fill="#5b7a5c" />
      <path d="M6.5 27.4c4.8-3.8 9.3-6.6 15-7.6" stroke="#f1ecdd" strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? 'bg-paper/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <LeafMark className="h-7 w-7" />
          <span className="font-display text-xl italic tracking-tight text-ink">MicroGrow</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="hidden rounded-full border border-ink/15 px-5 py-2 text-sm font-medium text-ink transition-colors hover:border-moss hover:text-moss-deep sm:block"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="hidden rounded-full bg-soil px-5 py-2 text-sm font-medium text-cream transition-colors hover:bg-moss-deep sm:block"
          >
            Start your yard
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-paper/60 backdrop-blur-sm md:hidden"
          >
            <span className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 top-0 z-50 flex flex-col bg-soil px-6 pb-10 pt-6 transition-opacity duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl italic tracking-tight text-cream">MicroGrow</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-transform duration-300"
          >
            <span className="absolute h-px w-4 rotate-45 bg-cream" />
            <span className="absolute h-px w-4 -rotate-45 bg-cream" />
          </button>
        </div>
        <nav className="mt-20 flex flex-col gap-7">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
              className={`font-display text-3xl text-cream/90 transition-all duration-500 ease-out ${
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
          style={{ transitionDelay: open ? '380ms' : '0ms' }}
          className={`mt-auto flex items-center justify-center rounded-full bg-cream px-6 py-4 text-sm font-semibold text-soil transition-all duration-500 ease-out ${
            open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          Start your yard profile
        </a>
      </div>
    </header>
  )
}
