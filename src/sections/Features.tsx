import Reveal from '../components/Reveal'
import Parallax from '../components/Parallax'
import SectionHead from '../components/SectionHead'
import { PinGlyph, LayersGlyph, CalendarGlyph, PawGlyph, SparkGlyph, SyncGlyph } from '../components/glyphs'

const features = [
  {
    glyph: PinGlyph,
    title: 'Location-based querying',
    body: 'A town or zip becomes real coordinates and a regional climate baseline — frost dates and norms, not a generic hardiness zone.',
  },
  {
    glyph: LayersGlyph,
    title: 'A yard profile that matters',
    body: 'Topography, heat sinks, wind barriers, infrastructure, soil — saved, so your calendar reads like it was written for your piece of ground.',
  },
  {
    glyph: CalendarGlyph,
    title: 'A smart planting table',
    body: 'Dozens of crops with per-yard planting windows, harvest dates, and frost-risk flags that update whenever your profile changes.',
  },
  {
    glyph: PawGlyph,
    title: 'Local wildlife risk panel',
    body: 'iNaturalist observations within 25 miles, read as a pressure index — chipmunks and foxes to watch, bees and owls to encourage.',
  },
  {
    glyph: SparkGlyph,
    title: 'An AI plant helper',
    body: 'Type any plant that isn’t in the table and get structured care: sun, frost tolerance, spacing, watering, soil, harvest days, and one hard-won tip.',
  },
  {
    glyph: SyncGlyph,
    title: 'Accounts that travel',
    body: 'Optional sign-in keeps your yard settings and history synced across devices — the same garden, however you open it.',
  },
]

export default function Features() {
  return (
    <section
      id="what"
      className="relative overflow-hidden border-t border-white/5 bg-paper-2 px-5 py-28 sm:px-8 sm:py-36"
    >
      <Parallax speed={0.05} className="pointer-events-none absolute bottom-10 left-[-10%]">
        <div aria-hidden="true" className="h-[26rem] w-[26rem] rounded-full bg-moss/[0.05] blur-3xl" />
      </Parallax>
      <div className="relative mx-auto max-w-6xl">
        <SectionHead index="03" kicker="What you get">
          Everything a good neighbor would tell you, <em className="italic">written down</em>.
        </SectionHead>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map(({ glyph: Glyph, title, body }, i) => (
            <Reveal key={title} delay={(i % 3) * 90}>
              <div className="card-surface group h-full p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-moss/25 bg-moss/10 text-moss-deep transition-all duration-300 group-hover:border-moss group-hover:bg-moss group-hover:text-paper group-hover:shadow-glow">
                  <Glyph className="h-5 w-5" />
                </div>
                <h3 className="mt-7 font-display text-xl text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} from="blur">
          <p className="glass-panel mt-12 flex items-start gap-3 p-5 text-sm leading-relaxed text-ink-soft sm:p-6">
            <SparkGlyph className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
            <span>
              The wildlife panel leans on the <span className="font-medium text-ink">iNaturalist</span> community's
              observations; the plant helper is powered by <span className="font-medium text-ink">Gemini</span>.
              Everything else runs on public climate records and the math of your own yard.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
