import Reveal from '../components/Reveal'
import Parallax from '../components/Parallax'
import Sprig from '../components/Sprig'

export default function Cta() {
  return (
    <section id="cta" className="relative overflow-hidden border-t border-white/5 bg-soil px-5 py-32 sm:px-8 sm:py-40">
      <Parallax speed={0.1} className="pointer-events-none absolute -left-10 -top-14">
        <Sprig className="h-56 w-44 -rotate-12 text-moss/30" />
      </Parallax>
      <Parallax speed={-0.07} className="pointer-events-none absolute -bottom-16 -right-8">
        <Sprig className="h-56 w-44 rotate-[150deg] text-moss/25" />
      </Parallax>
      <Parallax speed={0.04} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div aria-hidden="true" className="h-[32rem] w-[32rem] rounded-full bg-moss/[0.09] blur-3xl" />
      </Parallax>

      <Reveal className="relative mx-auto max-w-3xl">
        <div className="glass-panel px-6 py-14 text-center sm:px-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-moss">Your turn</p>
          <h2 className="h-display mt-6 font-display text-ink">
            Start your own <em className="italic">yard profile</em>.
          </h2>
          <p className="measure mx-auto mt-6 text-lg leading-relaxed text-cream/70">
            Ten minutes, one honest walk around the yard, and a planting calendar written for your piece of ground —
            with frost-risk warnings before the weather has a chance to surprise you.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://garden-thing.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-8 py-3.5 text-sm"
            >
              Begin your profile
            </a>
            <a href="#why" className="btn btn-secondary px-8 py-3.5 text-sm">
              Read the science
            </a>
          </div>
          <p className="mt-8 text-sm text-cream/50">
            Free to start. Your profile stays on your device until you sign in.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
