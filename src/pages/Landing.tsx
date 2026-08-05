import { useEffect, useRef } from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import Problem from '../sections/Problem'
import HowItWorks from '../sections/HowItWorks'
import Features from '../sections/Features'
import Cta from '../sections/Cta'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1280&q=85'
const FRONT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4'
const OVERLAY_IMAGE =
  'https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png'

const PRODUCT_URL = 'https://garden-thing.vercel.app/'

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
      canvas.width = Math.max(1, reveal.clientWidth || window.innerWidth)
      canvas.height = Math.max(1, reveal.clientHeight || window.innerHeight)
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
      // Map viewport cursor to the hero's local space so the spotlight tracks while scrolling
      const rect = reveal.getBoundingClientRect()
      const gx = smoothX - rect.left
      const gy = smoothY - rect.top
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, RADIUS)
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

export default function Landing() {
  const gridWrapRef = useRef<HTMLDivElement>(null)
  const bgWrapRef = useRef<HTMLDivElement>(null)
  const wordWrapRef = useRef<HTMLDivElement>(null)
  const ctaWrapRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLImageElement>(null)
  const videoWrapRef = useRef<HTMLDivElement>(null)
  const cueRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Scroll-out choreography: as the hero leaves the viewport each layer drifts at
  // its own speed and fades — parallax on the way down to the next section.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => {
      const raw = window.scrollY / window.innerHeight
      const p = Math.min(Math.max(raw, 0), 1)
      const ease = 1 - (1 - p) * (1 - p)

      if (gridWrapRef.current) {
        gridWrapRef.current.style.transform = `translate3d(0, ${ease * 150}px, 0)`
        gridWrapRef.current.style.opacity = `${0.1 * (1 - ease)}`
      }
      if (bgWrapRef.current) {
        bgWrapRef.current.style.transform = `scale(${1 + ease * 0.1}) translate3d(0, ${ease * 48}px, 0)`
        bgWrapRef.current.style.opacity = `${1 - ease * 0.35}`
      }
      if (wordWrapRef.current) {
        wordWrapRef.current.style.transform = `translate3d(0, ${ease * 120}px, 0) scale(${1 + ease * 0.05})`
        wordWrapRef.current.style.opacity = `${1 - ease}`
      }
      if (ctaWrapRef.current) {
        ctaWrapRef.current.style.transform = `translate3d(0, ${ease * 110}px, 0)`
        ctaWrapRef.current.style.opacity = `${1 - ease}`
      }
      if (overlayRef.current) overlayRef.current.style.opacity = `${1 - ease * 0.6}`
      if (videoWrapRef.current) videoWrapRef.current.style.opacity = `${1 - ease}`
      if (cueRef.current) cueRef.current.style.opacity = `${Math.max(0, 1 - p * 2)}`
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="grain bg-paper text-ink">
      <ScrollProgress />
      <Nav />
      <main>
        {/* Layers 1–7 — full-viewport cinematic hero */}
        <section
          id="top"
          className="font-helvetica-neue relative h-screen w-full overflow-hidden bg-black"
        >
          <div ref={gridWrapRef} className="absolute inset-0 z-0 will-change-transform">
            <GridLayer />
          </div>

          <div ref={bgWrapRef} className="absolute inset-0 z-10 will-change-transform">
            <div
              className="hero-fade absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url("${BG_IMAGE_1}")` }}
              aria-hidden="true"
            />
          </div>

          {/* Atmosphere — top scrim for nav legibility + soft vignette for depth */}
          <div
            className="pointer-events-none absolute inset-0 z-[15]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 38%), radial-gradient(120% 100% at 50% 42%, transparent 52%, rgba(0,0,0,0.55) 100%)',
            }}
            aria-hidden="true"
          />

          <div
            ref={wordWrapRef}
            className="absolute inset-x-0 top-16 z-20 text-center will-change-transform sm:top-24 md:top-28"
          >
            <h1 className="hero-word hero-title font-instrument-serif whitespace-nowrap uppercase text-white">
              MicroGrow
            </h1>
          </div>

          <img
            ref={overlayRef}
            src={OVERLAY_IMAGE}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[25] h-full w-full object-cover"
          />

          <div ref={videoWrapRef} className="absolute inset-0 z-30">
            <SpotlightReveal />
          </div>

          {/* Bottom fade — blends the hero into the first section */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[31] h-44 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/25 to-transparent"
            aria-hidden="true"
          />

          {/* Hero CTA — above the video reveal so it always reads */}
          <div
            ref={ctaWrapRef}
            className="pointer-events-none absolute inset-x-0 top-[56%] z-40 px-5 text-center will-change-transform"
          >
            <p className="hero-fade-late text-xs font-medium uppercase tracking-[0.3em] text-white/60">
              The dynamic micro-climate gardening assistant
            </p>
            <div className="hero-fade-late mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
              <a
                href={PRODUCT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary pointer-events-auto px-6 py-3 text-sm"
              >
                Start Your Yard
              </a>
              <a href="#why" className="btn btn-secondary pointer-events-auto px-6 py-3 text-sm">
                Read the science
              </a>
            </div>
          </div>

          {/* Scroll cue — invites the visitor down into the story */}
          <div
            ref={cueRef}
            className="pointer-events-none absolute bottom-10 left-1/2 z-[32] flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/50">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/20" aria-hidden="true">
              <span className="hero-cue-dot absolute left-0 top-0 h-3 w-px bg-moss" />
            </span>
          </div>
        </section>

        <Problem />
        <HowItWorks />
        <Features />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
