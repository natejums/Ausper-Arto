import type { FamilyRollup } from '../../lib/metrics'
import { FAMILY_NAMES } from '../../data/catalog'
import { CONTROL_STATUS_COLORS } from '../../lib/colors'
import { ChartCard, Legend } from './ChartCard'
import { useTooltip } from './useTooltip'

const SEGMENTS = [
  { key: 'implemented', label: 'Implemented', color: CONTROL_STATUS_COLORS.Implemented },
  { key: 'partial', label: 'Partially implemented', color: CONTROL_STATUS_COLORS['Partially Implemented'] },
  { key: 'planned', label: 'Planned', color: CONTROL_STATUS_COLORS.Planned },
  { key: 'notAssessed', label: 'Not assessed', color: CONTROL_STATUS_COLORS['Not Assessed'] },
] as const

/** Horizontal stacked bars: control implementation status by 800-53 family. */
export function FamilyStack({ rollups }: { rollups: FamilyRollup[] }) {
  const { boxRef, showTip, hideTip, tipNode } = useTooltip()

  const chart = (
    <div className="chart-box" ref={boxRef}>
      <div style={{ display: 'grid', gap: 7 }}>
        {rollups.map((r) => {
          const applicable = r.total - r.notApplicable
          const done = r.implemented
          const segs = SEGMENTS.map((s) => ({ ...s, count: r[s.key] })).filter((s) => s.count > 0)
          return (
            <div
              key={r.family}
              style={{ display: 'grid', gridTemplateColumns: '44px 1fr 52px', gap: 12, alignItems: 'center' }}
            >
              <span
                style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-2)' }}
                title={FAMILY_NAMES[r.family]}
              >
                {r.family}
              </span>
              <div
                style={{ display: 'flex', gap: 2, height: 14 }}
                role="img"
                aria-label={`${FAMILY_NAMES[r.family]}: ${done} of ${applicable} applicable controls implemented`}
              >
                {segs.map((s, i) => (
                  <div
                    key={s.key}
                    onMouseMove={(e) =>
                      showTip(
                        e,
                        <>
                          <div className="tip-label">
                            {r.family} — {FAMILY_NAMES[r.family]}
                          </div>
                          <div>
                            {s.label}: <strong>{s.count}</strong> of {applicable} applicable
                          </div>
                        </>,
                      )
                    }
                    onMouseLeave={hideTip}
                    style={{
                      width: `${(s.count / Math.max(applicable, 1)) * 100}%`,
                      background: s.color,
                      borderRadius: i === segs.length - 1 ? '0 4px 4px 0' : 0,
                    }}
                  />
                ))}
              </div>
              <span
                style={{
                  fontSize: 12,
                  color: 'var(--ink-3)',
                  textAlign: 'right',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {done}/{applicable}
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
          <th>Family</th>
          <th className="num">Implemented</th>
          <th className="num">Partial</th>
          <th className="num">Planned</th>
          <th className="num">Not assessed</th>
          <th className="num">N/A</th>
        </tr>
      </thead>
      <tbody>
        {rollups.map((r) => (
          <tr key={r.family}>
            <td>
              {r.family} — {FAMILY_NAMES[r.family]}
            </td>
            <td className="num">{r.implemented}</td>
            <td className="num">{r.partial}</td>
            <td className="num">{r.planned}</td>
            <td className="num">{r.notAssessed}</td>
            <td className="num">{r.notApplicable}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <ChartCard
      title="Control implementation by family"
      subtitle="NIST SP 800-53 Rev 5 — right column shows implemented / applicable"
      legend={<Legend items={SEGMENTS.map((s) => ({ color: s.color, label: s.label }))} />}
      chart={chart}
      table={table}
    />
  )
}
