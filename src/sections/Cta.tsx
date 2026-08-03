import Reveal from '../components/Reveal'
import Sprig from '../components/Sprig'

export default function Cta() {
  return (
    <section id="cta" className="relative overflow-hidden bg-soil px-5 py-28 text-cream sm:px-8 sm:py-36">
      <Sprig className="pointer-events-none absolute -left-10 -top-14 h-56 w-44 -rotate-12 text-moss/25" />
      <Sprig className="pointer-events-none absolute -bottom-16 -right-8 h-56 w-44 rotate-[150deg] text-moss/20" />

      <Reveal className="relative mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-moss">Your turn</p>
        <h2 className="mt-6 font-display text-4xl leading-[1.05] sm:text-6xl">
          Start your own <em className="italic text-moss">yard profile</em>.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
          Ten minutes, one honest walk around the yard, and a planting calendar written for your piece of ground — with
          frost-risk warnings before the weather has a chance to surprise you.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#top"
            className="rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-soil transition-all hover:-translate-y-0.5 hover:bg-white"
          >
            Begin your profile
          </a>
          <a
            href="#why"
            className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-cream/60"
          >
            Read the science
          </a>
        </div>
        <p className="mt-6 text-sm text-cream/50">Free to start. Your profile stays on your device until you sign in.</p>
      </Reveal>
    </section>
  )
}
