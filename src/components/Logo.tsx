export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Arto mark"
    >
      <polygon
        points="24,3 43,13.5 43,34.5 24,45 5,34.5 5,13.5"
        stroke="#d4af37"
        strokeWidth="2"
        fill="rgba(212,175,55,0.06)"
      />
      <path
        d="M14.5 33.5 L24 12.5 L33.5 33.5"
        stroke="#d4af37"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <line
        x1="19.4"
        y1="26.5"
        x2="28.6"
        y2="26.5"
        stroke="#d4af37"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
