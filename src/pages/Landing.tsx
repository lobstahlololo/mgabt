import { useEffect, useRef } from 'react'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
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
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="grain bg-paper text-ink">
      <Nav />
      <main>
        {/* Layers 1–5 — full-viewport hero */}
        <section
          id="top"
          className="font-helvetica-neue relative h-screen w-full overflow-hidden bg-black"
        >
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
