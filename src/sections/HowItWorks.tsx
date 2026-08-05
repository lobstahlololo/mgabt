import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'

const steps = [
  {
    n: '01',
    title: 'Tell us where you garden',
    body: 'Enter your town or zip. MicroGrow resolves it to real coordinates and pulls the region’s climate baseline — frost dates, temperature norms, the length of your growing season.',
  },
  {
    n: '02',
    title: 'Walk us around your yard',
    body: 'Set your topography, infrastructure, wind, and soil. Each choice nudges the baseline toward a micro-climate that is actually yours — no two yards come out the same.',
  },
  {
    n: '03',
    title: 'Read your planting table',
    body: 'Dozens of crops, each with a planting window, a harvest date, and a frost-risk flag adjusted to your profile — so you plant on schedule, not on a guess.',
  },
  {
    n: '04',
    title: 'Ask about anything else',
    body: 'The AI plant helper answers any crop that isn’t in the table. The wildlife panel shows what’s active within 25 miles — pests to watch for, and the bees and owls worth keeping around.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="border-t border-ink/10 bg-paper px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead index="02" kicker="How it works">
            From town record to <em className="italic">your</em> ground, in four steps.
          </SectionHead>
          <Reveal delay={120}>
            <p className="measure mt-8 text-lg leading-relaxed text-ink-soft">
              The whole process takes about ten minutes — most of it spent looking out the window, or better, walking
              the yard. The result is a calendar that treats your garden like the specific place it is.
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 90}>
              <div className="group flex items-start gap-6 py-10 sm:gap-10">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-moss/25 bg-moss/[0.07] font-display text-base italic text-moss transition-all duration-300 group-hover:border-moss/60 group-hover:bg-moss group-hover:text-paper sm:h-14 sm:w-14">
                  {step.n}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                  <p className="measure mt-3 leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
