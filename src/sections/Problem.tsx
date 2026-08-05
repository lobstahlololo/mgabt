import Reveal from '../components/Reveal'
import Parallax from '../components/Parallax'
import SectionHead from '../components/SectionHead'
import { SlopeGlyph, WallGlyph, WindGlyph } from '../components/glyphs'

const shifters = [
  {
    glyph: SlopeGlyph,
    title: 'Elevation & aspect',
    body: 'A dip of a few feet, or a slope that faces away from the sun, can hold frost for hours after the rest of the neighborhood has cleared.',
  },
  {
    glyph: WallGlyph,
    title: 'Heat sinks',
    body: 'Paved drives, stone walls, and house foundations bank daytime warmth and let it out at night — a small but real edge in a cold spring.',
  },
  {
    glyph: WindGlyph,
    title: 'Wind & soil',
    body: 'A windbreak holds heat in. Sandy soil drains and warms early; heavy clay stays cold and wet. All of it moves your dates.',
  },
]

export default function Problem() {
  return (
    <section
      id="why"
      className="relative overflow-hidden border-t border-white/5 bg-paper-2 px-5 py-28 sm:px-8 sm:py-36"
    >
      <Parallax speed={0.06} className="pointer-events-none absolute right-[-12%] top-16">
        <div aria-hidden="true" className="h-[26rem] w-[26rem] rounded-full bg-moss/[0.06] blur-3xl" />
      </Parallax>
      <div className="relative mx-auto max-w-6xl">
        <SectionHead index="01" kicker="Why micro-climate matters">
          A frost date is a county-wide <em className="italic">rumor</em>.
        </SectionHead>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="space-y-5">
              <p className="measure text-lg leading-relaxed text-ink-soft">
                Standard planting calendars are written for averages — a whole region, sometimes a whole state, gets
                one date for “the last frost.” But averages are built by erasing the very thing that matters: the
                difference between one yard and the next.
              </p>
              <p className="measure text-lg leading-relaxed text-ink-soft">
                MicroGrow takes the region's real meteorological baseline — local frost dates, climate data — and runs
                it through the variables of your actual yard: elevation dips, heat sinks, wind barriers,
                infrastructure, and soil. What comes out is a set of planting windows that hold up on your ground, not
                on a map.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} from="blur">
            <blockquote className="glass-panel border-l-2 border-l-moss/70 p-8 font-display text-2xl italic leading-snug text-ink sm:p-10 sm:text-3xl">
              “Two gardens four hundred yards apart can be a fortnight apart when frost arrives. The difference is
              never in the calendar — it's in the ground.”
            </blockquote>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-5 md:grid-cols-3 lg:gap-6">
          {shifters.map(({ glyph: Glyph, title, body }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="card-surface group h-full p-8">
                <Glyph className="h-9 w-9 text-moss-deep transition-colors duration-300 group-hover:text-moss" />
                <h3 className="mt-7 font-display text-xl text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
