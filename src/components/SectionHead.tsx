import type { ReactNode } from 'react'
import Reveal from './Reveal'

type SectionHeadProps = {
  index: string
  kicker: string
  children: ReactNode
}

export default function SectionHead({ index, kicker, children }: SectionHeadProps) {
  return (
    <Reveal>
      <div className="flex items-center gap-4">
        <span className="font-display text-lg italic text-moss">{index}</span>
        <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-ink-soft">{kicker}</span>
      </div>
      <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-ink sm:text-5xl">{children}</h2>
    </Reveal>
  )
}
