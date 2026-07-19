export function Badge({ color, label }: { color: string; label: string }) {
  return (
    <span className="badge">
      <span className="dot" style={{ background: color }} aria-hidden="true" />
      {label}
    </span>
  )
}
