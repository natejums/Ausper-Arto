import { useMemo, useState } from 'react'
import { useStore } from '../state/store'
import { POAM_STATUS_COLORS, SEVERITY_COLORS } from '../lib/colors'
import { isOpenPoam } from '../lib/metrics'
import { formatDate, parseLocalDate } from '../lib/format'
import { Badge } from '../components/Badge'
import type { Poam, PoamStatus } from '../types'

const ALL_STATUSES: PoamStatus[] = ['Open', 'In Progress', 'Completed', 'Risk Accepted']

export function Poams() {
  const { data, systemId, setPoamStatus } = useStore()
  const [status, setStatus] = useState('all')
  const [openPoam, setOpenPoam] = useState<Poam | null>(null)

  const poams = useMemo(
    () =>
      data.poams
        .filter((p) => p.systemId === systemId)
        .filter((p) => status === 'all' || p.status === status)
        .sort((a, b) => a.scheduledCompletion.localeCompare(b.scheduledCompletion)),
    [data.poams, systemId, status],
  )

  const selected = openPoam ? data.poams.find((p) => p.id === openPoam.id) : null
  const today = new Date()

  return (
    <>
      <div className="filter-row">
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 'auto' }}>
          {poams.length} items
        </span>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>ID</th>
                <th>Weakness</th>
                <th>Severity</th>
                <th>Control</th>
                <th>Status</th>
                <th>Scheduled completion</th>
                <th>Owner</th>
              </tr>
            </thead>
            <tbody>
              {poams.map((p) => {
                const overdue = isOpenPoam(p) && parseLocalDate(p.scheduledCompletion) < today
                return (
                  <tr key={p.id}>
                    <td>
                      <button type="button" className="row-btn" onClick={() => setOpenPoam(p)}>
                        {p.id}
                      </button>
                    </td>
                    <td style={{ maxWidth: 360 }}>{p.weakness}</td>
                    <td>
                      <Badge color={SEVERITY_COLORS[p.severity]} label={p.severity} />
                    </td>
                    <td>{p.controlId}</td>
                    <td>
                      <select
                        className="select"
                        style={{ padding: '4px 8px', fontSize: 12 }}
                        value={p.status}
                        onChange={(e) => setPoamStatus(p.id, e.target.value as PoamStatus)}
                        aria-label={`Status for ${p.id}`}
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={{ color: overdue ? 'var(--critical)' : 'var(--ink-3)' }}>
                      {formatDate(p.scheduledCompletion)}
                      {overdue ? ' · overdue' : ''}
                    </td>
                    <td style={{ color: 'var(--ink-2)' }}>{p.owner}</td>
                  </tr>
                )
              })}
              {poams.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ color: 'var(--ink-3)', textAlign: 'center', padding: 24 }}>
                    No POA&M items match the current filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      {selected ? (
        <PoamDrawer
          poam={selected}
          onClose={() => setOpenPoam(null)}
          onStatusChange={(s) => setPoamStatus(selected.id, s)}
        />
      ) : null}
    </>
  )
}

function PoamDrawer({
  poam,
  onClose,
  onStatusChange,
}: {
  poam: Poam
  onClose: () => void
  onStatusChange: (s: PoamStatus) => void
}) {
  return (
    <>
      <div className="drawer-scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label={`POA&M ${poam.id}`}>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="kicker">Plan of Action &amp; Milestones</div>
        <h2>{poam.id}</h2>
        <p style={{ color: 'var(--ink-2)', marginTop: 6 }}>{poam.weakness}</p>

        <div className="drawer-section">
          <h3>Status</h3>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge color={POAM_STATUS_COLORS[poam.status]} label={poam.status} />
            <Badge color={SEVERITY_COLORS[poam.severity]} label={`${poam.severity} severity`} />
            <select
              className="select"
              value={poam.status}
              onChange={(e) => onStatusChange(e.target.value as PoamStatus)}
              aria-label="Change POA&M status"
            >
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="drawer-section">
          <h3>Details</h3>
          <dl className="kv">
            <dt>Related control</dt>
            <dd>{poam.controlId}</dd>
            <dt>Identified</dt>
            <dd>{formatDate(poam.identified)}</dd>
            <dt>Scheduled completion</dt>
            <dd>{formatDate(poam.scheduledCompletion)}</dd>
            <dt>Owner</dt>
            <dd>{poam.owner}</dd>
            <dt>Source</dt>
            <dd>{poam.source}</dd>
          </dl>
        </div>

        <div className="drawer-section">
          <h3>Milestones</h3>
          {poam.milestones.map((m) => (
            <div key={m.text} className={`milestone${m.done ? ' done' : ''}`}>
              <span>{m.done ? '✓ ' : ''}{m.text}</span>
              <span className="m-due">{formatDate(m.due)}</span>
            </div>
          ))}
        </div>
      </aside>
    </>
  )
}
