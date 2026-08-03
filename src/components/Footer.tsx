export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-display text-lg italic text-ink">MicroGrow</span>
          <span className="hidden text-sm text-ink-soft sm:inline">
            · a field guide to the weather in your own backyard
          </span>
        </div>
        <p className="text-sm text-ink-soft">© {new Date().getFullYear()} MicroGrow</p>
      </div>
    </footer>
  )
}
