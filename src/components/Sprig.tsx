type SprigProps = {
  className?: string
}

/** Decorative botanical sprig drawn as stylized leaves along a curved stem. */
export default function Sprig({ className = '' }: SprigProps) {
  return (
    <svg viewBox="0 0 200 280" fill="none" className={className} aria-hidden="true">
      <path
        d="M100 276 C94 220 108 160 98 96 C94 66 92 42 96 12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M100 232 C78 230 58 220 52 204 C72 202 92 210 100 232 Z" fill="currentColor" opacity="0.85" />
      <path d="M102 196 C124 194 142 186 150 172 C132 170 112 178 102 196 Z" fill="currentColor" opacity="0.7" />
      <path d="M100 160 C78 158 60 148 56 132 C76 130 92 140 100 160 Z" fill="currentColor" opacity="0.8" />
      <path d="M102 124 C122 122 138 114 146 100 C128 98 112 106 102 124 Z" fill="currentColor" opacity="0.65" />
      <path d="M100 88 C80 86 64 76 60 62 C78 60 92 70 100 88 Z" fill="currentColor" opacity="0.75" />
      <path d="M98 30 C84 26 72 16 70 4 C84 6 96 14 98 30 Z" fill="currentColor" opacity="0.9" />
      <path d="M98 30 C112 26 124 16 126 4 C112 6 100 14 98 30 Z" fill="currentColor" opacity="0.7" />
    </svg>
  )
}
