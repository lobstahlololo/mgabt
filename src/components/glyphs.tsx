type GlyphProps = { className?: string }

export function PinGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21.5S5 16 5 10a7 7 0 1 1 14 0c0 6-7 11.5-7 11.5Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function SlopeGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 20 10 8l4 6 7-11" />
      <path d="M3 20h18" />
    </svg>
  )
}

export function WallGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M4 9.5h16M4 15.5h16M10 3v6.5M17 3v6.5M10 9.5V21M17 9.5V21" />
    </svg>
  )
}

export function WindGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M3 8.5h11a2.2 2.2 0 1 0-2.2-2.2" />
      <path d="M3 12.5h15.5a2.2 2.2 0 1 1-2.2 2.2" />
      <path d="M3 16.5h8" />
    </svg>
  )
}

export function LayersGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17.5 9 5 9-5" />
    </svg>
  )
}

export function CalendarGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
    </svg>
  )
}

export function PawGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className} aria-hidden="true">
      <ellipse cx="12" cy="15" rx="3.4" ry="2.8" />
      <circle cx="6.5" cy="11.5" r="1.6" />
      <circle cx="17.5" cy="11.5" r="1.6" />
      <circle cx="8.6" cy="6.8" r="1.5" />
      <circle cx="15.4" cy="6.8" r="1.5" />
    </svg>
  )
}

export function SparkGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3c.7 5.2 2.4 6.9 8 7.5-5.6.6-7.3 2.3-8 7.5-.7-5.2-2.4-6.9-8-7.5 5.6-.6 7.3-2.3 8-7.5Z" />
      <path d="M18.5 15.5c.3 1.9.9 2.6 3 2.9-2.1.3-2.7 1-3 2.9-.3-1.9-.9-2.6-3-2.9 2.1-.3 2.7-1 3-2.9Z" />
    </svg>
  )
}

export function SyncGlyph({ className = '' }: GlyphProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 3v4.5h-4.5" />
    </svg>
  )
}
