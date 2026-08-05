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
    <section id="why" className="relative overflow-hidden border-t border-white/5 bg-paper-2 px-5 py-24 sm:px-8 sm:py-32">
      <Parallax speed={0.06} className="pointer-events-none absolute right-[-12%] top-16">
        <div aria-hidden="true" className="h-[26rem] w-[26rem] rounded-full bg-moss/[0.06] blur-3xl" />
      </Parallax>
      <div className="relative mx-auto max-w-6xl">
        <SectionHead index="01" kicker="Why micro-climate matters">
          A frost date is a county-wide <em className="italic">rumor</em>.
        </SectionHead>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink-soft">
              Standard planting calendars are written for averages — a whole region, sometimes a whole state, gets one
              date for “the last frost.” But averages are built by erasing the very thing that matters: the difference
              between one yard and the next.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              MicroGrow takes the region's real meteorological baseline — local frost dates, climate data — and runs it
              through the variables of your actual yard: elevation dips, heat sinks, wind barriers, infrastructure, and
              soil. What comes out is a set of planting windows that hold up on your ground, not on a map.
            </p>
          </Reveal>
          <Reveal delay={120} from="blur">
            <blockquote className="border-l-2 border-moss pl-6 font-display text-2xl italic leading-snug text-ink sm:text-3xl">
              “Two gardens four hundred yards apart can be a fortnight apart when frost arrives. The difference is never
              in the calendar — it's in the ground.”
            </blockquote>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {shifters.map(({ glyph: Glyph, title, body }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="group h-full rounded-sm border border-white/10 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-moss/50 hover:shadow-[0_20px_50px_-20px_rgba(127,174,114,0.25)]">
                <Glyph className="h-9 w-9 text-moss-deep" />
                <h3 className="mt-6 font-display text-xl text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
