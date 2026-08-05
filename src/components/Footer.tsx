export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <span className="font-display text-xl italic text-ink">MicroGrow</span>
          <p className="measure mt-2 text-sm leading-relaxed text-ink-soft">
            A field guide to the weather in your own backyard.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-ink-soft md:items-end">
          <span>Plant with the weather, not the calendar.</span>
          <span>© {new Date().getFullYear()} MicroGrow</span>
        </div>
      </div>
    </footer>
  )
}
