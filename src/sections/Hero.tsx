import Reveal from '../components/Reveal'
import Sprig from '../components/Sprig'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:pb-28">
      {/* soft botanical washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-moss/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-72 w-72 rounded-full bg-clay/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-moss" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-moss-deep">About this site</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Every garden keeps its own <em className="italic text-moss-deep">weather</em>.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              MicroGrow is a gardening assistant that starts with your town's real climate record and adjusts it for the
              specific ground you dig in — the frost-hollow at the foot of the hill, the warm stone wall, the sandy
              patch that dries out first. What you get is a planting calendar written for one yard: yours.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#cta"
                className="rounded-full bg-soil px-6 py-3 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-moss-deep"
              >
                Start your own yard profile
              </a>
              <a
                href="#how"
                className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-moss hover:text-moss-deep"
              >
                See how it works
              </a>
            </div>
            <p className="mt-5 text-sm text-ink-soft">Ten minutes, one honest walk around the yard.</p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative rounded-sm border border-ink/15 bg-cream p-7 shadow-[10px_10px_0_rgba(59,90,64,0.14)] sm:p-8">
            <div
              className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-[-2deg] rounded-[2px] bg-moss/25"
              aria-hidden="true"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-clay">Field note № 41</p>
            <p className="mt-5 font-display text-2xl italic text-ink">Maple Hollow, Vermont</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              North-facing slope. Frost pockets in the dip behind the barn; the paved drive holds heat into the evening.
              Town-average last frost: <span className="font-medium text-ink">May 12</span>. Here, at the foot of the
              hill: <span className="font-medium text-ink">May 26</span>.
            </p>
            <div className="mt-6 border-t border-dashed border-ink/25 pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-soft">
                Adjusted window · tomatoes
              </p>
              <p className="mt-1.5 font-display text-xl text-moss-deep">Plant June 2 — not a day before May 20</p>
            </div>
          </div>
          <Sprig className="pointer-events-none absolute -right-8 -top-16 h-40 w-32 rotate-12 text-moss/30" />
        </Reveal>
      </div>
    </section>
  )
}
