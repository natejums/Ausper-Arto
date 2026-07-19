import { useState, type ReactNode } from 'react'

interface ChartCardProps {
  title: string
  subtitle?: string
  chart: ReactNode
  table: ReactNode
  legend?: ReactNode
}

/** Card wrapper giving every chart its table-view twin. */
export function ChartCard({ title, subtitle, chart, table, legend }: ChartCardProps) {
  const [view, setView] = useState<'chart' | 'table'>('chart')
  return (
    <div className="card">
      <div className="card-head">
        <div>
          <div className="card-title">{title}</div>
          {subtitle ? <div className="card-sub">{subtitle}</div> : null}
        </div>
        <div className="seg-toggle" role="group" aria-label={`${title} view`}>
          <button
            type="button"
            className={`seg-btn${view === 'chart' ? ' active' : ''}`}
            onClick={() => setView('chart')}
            aria-pressed={view === 'chart'}
          >
            Chart
          </button>
          <button
            type="button"
            className={`seg-btn${view === 'table' ? ' active' : ''}`}
            onClick={() => setView('table')}
            aria-pressed={view === 'table'}
          >
            Table
          </button>
        </div>
      </div>
      {view === 'chart' ? (
        <>
          {legend ? <div style={{ marginBottom: 14 }}>{legend}</div> : null}
          {chart}
        </>
      ) : (
        <div className="table-wrap">{table}</div>
      )}
    </div>
  )
}

export function Legend({ items }: { items: { color: string; label: string }[] }) {
  return (
    <div className="legend">
      {items.map((it) => (
        <span key={it.label} className="legend-item">
          <span className="legend-swatch" style={{ background: it.color }} aria-hidden="true" />
          {it.label}
        </span>
      ))}
    </div>
  )
}
