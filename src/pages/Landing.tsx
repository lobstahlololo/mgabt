import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1280&q=85'
const FRONT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4'
const OVERLAY_IMAGE =
  'https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png'

const navItems = [
  { to: '/about', label: 'About' },
  { to: '/about#why', label: 'Science' },
  { to: '/about#how', label: 'How It Works' },
  { to: '/about#what', label: 'What You Get' },
  { to: '/about#cta', label: 'Reach Us' },
]

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
      <path
        d="M27 4C14.6 4 6 12 6 24.3c0 1.2.1 2.3.4 3.4C17.5 25 25.3 17.8 27 4Z"
        fill="#ffffff"
      />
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

/** Layer 1 — repeating 48px grid that parallax-shifts with the cursor (eased 0.06). */
function GridLayer() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let targetX = 0
    let targetY = 0
    let smoothX = 0
    let smoothY = 0
    let raf = 0

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX - window.innerWidth / 2) * 16
      targetY = (e.clientY - window.innerHeight / 2) * 16
    }
    const tick = () => {
      smoothX += (targetX - smoothX) * 0.06
      smoothY += (targetY - smoothY) * 0.06
      el.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 z-0 opacity-10 will-change-transform"
      aria-hidden="true"
    >
      <svg className="h-full w-full">
        <defs>
          <pattern id="microgrow-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#64748b" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#microgrow-grid)" />
      </svg>
    </div>
  )
}

/** Layer 5 — cursor-following radial spotlight that reveals the video beneath the mask. */
function SpotlightReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const RADIUS = 260
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let smoothX = targetX
    let smoothY = targetY
    let raf = 0

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }
    const tick = () => {
      smoothX += (targetX - smoothX) * 0.1
      smoothY += (targetY - smoothY) * 0.1
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const grad = ctx.createRadialGradient(smoothX, smoothY, 0, smoothX, smoothY, RADIUS)
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.4, 'rgba(255,255,255,1)')
      grad.addColorStop(0.6, 'rgba(255,255,255,0.75)')
      grad.addColorStop(0.75, 'rgba(255,255,255,0.4)')
      grad.addColorStop(0.88, 'rgba(255,255,255,0.12)')
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      const dataUrl = canvas.toDataURL()
      reveal.style.setProperty('-webkit-mask-image', `url("${dataUrl}")`)
      reveal.style.maskImage = `url("${dataUrl}")`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    tick()
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-0 opacity-0"
        aria-hidden="true"
      />
      <div ref={revealRef} className="pointer-events-none absolute inset-0 z-30">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: 'inset(40% 0 0 0)' }}
          src={FRONT_VIDEO}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </>
  )
}

function Nav({ onOpen }: { onOpen: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 sm:px-6">
      <Link to="/" aria-label="MicroGrow home" className="transition-opacity hover:opacity-80">
        <LogoMark />
      </Link>

      {/* Desktop center pill nav */}
      <nav className="liquid-glass absolute left-1/2 top-4 hidden -translate-x-1/2 items-center gap-1 rounded-full p-1.5 md:flex">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          to="/about#cta"
          className="liquid-glass hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 md:flex"
        >
          <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
          Start Your Yard
        </Link>
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open menu"
          className="liquid-glass flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
        >
          <span className="h-[1.5px] w-5 bg-white" aria-hidden="true" />
          <span className="h-[1.5px] w-3.5 bg-white" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`fixed inset-0 z-[55] flex flex-col bg-[#0a0a0a] px-6 pb-10 pt-6 transition-opacity duration-300 md:hidden ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="flex items-center justify-between">
        <LogoMark />
        <button
          type="button"
          onClick={onClose}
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
        {navItems.map((item, i) => (
          <Link
            key={item.label}
            to={item.to}
            onClick={onClose}
            style={{
              transitionDelay: open ? `${100 + i * 60}ms` : '0ms',
              transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.18, 1)',
            }}
            className={`text-3xl font-medium text-white/90 transition-all duration-500 sm:text-4xl ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Link
        to="/about#cta"
        onClick={onClose}
        style={{ transitionDelay: open ? '430ms' : '0ms' }}
        className={`liquid-glass mt-auto flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-medium text-white transition-all duration-500 ${
          open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
        Start Your Yard
      </Link>
    </div>
  )
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-white">
      <div className="font-helvetica-neue relative h-screen w-full overflow-hidden bg-black">
        <GridLayer />

        <div
          className="absolute inset-0 z-10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${BG_IMAGE_1}")` }}
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 top-20 z-20 text-center sm:top-28 md:top-32">
          <h1 className="font-instrument-serif whitespace-nowrap text-[4.5rem] uppercase leading-[0.9] text-white xs:text-[5.5rem] sm:text-[10rem] md:text-[13rem] lg:text-[16rem]">
            MicroGrow
          </h1>
        </div>

        <img
          src={OVERLAY_IMAGE}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[25] h-full w-full object-cover"
        />

        <SpotlightReveal />
      </div>

      <Nav onOpen={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  )
}
