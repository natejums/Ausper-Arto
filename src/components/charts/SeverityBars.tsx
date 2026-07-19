import type { PoamSeverity } from '../../types'
import { SEVERITY_COLORS } from '../../lib/colors'
import { SEVERITY_ORDER } from '../../lib/metrics'
import { ChartCard } from './ChartCard'
import { useTooltip } from './useTooltip'

/** Open POA&M items by severity — horizontal bars on the reserved status scale. */
export function SeverityBars({ counts }: { counts: Record<PoamSeverity, number> }) {
  const { boxRef, showTip, hideTip, tipNode } = useTooltip()
  const max = Math.max(...SEVERITY_ORDER.map((s) => counts[s]), 1)

  const chart = (
    <div className="chart-box" ref={boxRef}>
      <div style={{ display: 'grid', gap: 10 }}>
        {SEVERITY_ORDER.map((sev) => {
          const count = counts[sev]
          return (
            <div
              key={sev}
              style={{ display: 'grid', gridTemplateColumns: '72px 1fr 32px', gap: 12, alignItems: 'center' }}
            >
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-2)' }}>{sev}</span>
              <div style={{ height: 14 }} role="img" aria-label={`${sev}: ${count} open`}>
                {count > 0 ? (
                  <div
                    onMouseMove={(e) =>
                      showTip(
                        e,
                        <>
                          <div className="tip-label">{sev} severity</div>
                          <div>
                            Open items: <strong>{count}</strong>
                          </div>
                        </>,
                      )
                    }
                    onMouseLeave={hideTip}
                    style={{
                      width: `${(count / max) * 100}%`,
                      minWidth: 8,
                      height: '100%',
                      background: SEVERITY_COLORS[sev],
                      borderRadius: '0 4px 4px 0',
                    }}
                  />
                ) : null}
              </div>
              <span
                style={{
                  fontSize: 12,
                  color: 'var(--ink-3)',
                  textAlign: 'right',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {count}
              </span>
            </div>
          )
        })}
      </div>
      {tipNode}
    </div>
  )

  const table = (
    <table className="data">
      <thead>
        <tr>
          <th>Severity</th>
          <th className="num">Open items</th>
        </tr>
      </thead>
      <tbody>
        {SEVERITY_ORDER.map((sev) => (
          <tr key={sev}>
            <td>{sev}</td>
            <td className="num">{counts[sev]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <ChartCard
      title="Open POA&M items by severity"
      subtitle="Open and in-progress items"
      chart={chart}
      table={table}
    />
  )
}
