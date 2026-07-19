import { useMemo, useState } from 'react'
import { useStore } from '../state/store'
import { FAMILIES, FAMILY_NAMES } from '../data/catalog'
import { CONTROL_STATUS_COLORS } from '../lib/colors'
import { formatDate } from '../lib/format'
import { Badge } from '../components/Badge'
import type { Control, ControlStatus } from '../types'

const ALL_STATUSES: ControlStatus[] = [
  'Implemented',
  'Partially Implemented',
  'Planned',
  'Not Assessed',
  'Not Applicable',
]

export function Controls() {
  const { data, systemId, setControlStatus } = useStore()
  const [family, setFamily] = useState('all')
  const [status, setStatus] = useState('all')
  const [query, setQuery] = useState('')
  const [openControl, setOpenControl] = useState<Control | null>(null)

  const controls = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.controls
      .filter((c) => c.systemId === systemId)
      .filter((c) => family === 'all' || c.family === family)
      .filter((c) => status === 'all' || c.status === status)
      .filter(
        (c) =>
          q === '' ||
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q),
      )
  }, [data.controls, systemId, family, status, query])

  const selected = openControl
    ? data.controls.find((c) => c.systemId === openControl.systemId && c.id === openControl.id)
    : null

  return (
    <>
      <div className="filter-row">
        <input
          className="input"
          type="search"
          placeholder="Search controls, titles, owners…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search controls"
        />
        <select className="select" value={family} onChange={(e) => setFamily(e.target.value)} aria-label="Filter by family">
          <option value="all">All families</option>
          {FAMILIES.map((f) => (
            <option key={f} value={f}>
              {f} — {FAMILY_NAMES[f]}
            </option>
          ))}
        </select>
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span style={{ fontSize: 12, color: 'var(--ink-3)', marginLeft: 'auto' }}>
          {controls.length} controls
        </span>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Control</th>
                <th>Title</th>
                <th>Status</th>
                <th>Owner</th>
                <th className="num">Evidence</th>
                <th>Last reviewed</th>
              </tr>
            </thead>
            <tbody>
              {controls.map((c) => (
                <tr key={c.id}>
                  <td>
                    <button type="button" className="row-btn" onClick={() => setOpenControl(c)}>
                      {c.id}
                    </button>
                  </td>
                  <td style={{ maxWidth: 340 }}>{c.title}</td>
                  <td>
                    <Badge color={CONTROL_STATUS_COLORS[c.status]} label={c.status} />
                  </td>
                  <td style={{ color: 'var(--ink-2)' }}>{c.owner}</td>
                  <td className="num">{c.evidenceIds.length}</td>
                  <td style={{ color: 'var(--ink-3)' }}>{formatDate(c.lastReviewed)}</td>
                </tr>
              ))}
              {controls.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ color: 'var(--ink-3)', textAlign: 'center', padding: 24 }}>
                    No controls match the current filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      {selected ? (
        <ControlDrawer
          control={selected}
          onClose={() => setOpenControl(null)}
          onStatusChange={(s) => setControlStatus(selected.systemId, selected.id, s)}
        />
      ) : null}
    </>
  )
}

function ControlDrawer({
  control,
  onClose,
  onStatusChange,
}: {
  control: Control
  onClose: () => void
  onStatusChange: (s: ControlStatus) => void
}) {
  const { data } = useStore()
  const evidence = data.evidence.filter(
    (e) => e.systemId === control.systemId && e.controlIds.includes(control.id),
  )
  const poams = data.poams.filter(
    (p) => p.systemId === control.systemId && p.controlId === control.id,
  )

  return (
    <>
      <div className="drawer-scrim" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label={`Control ${control.id}`}>
        <button type="button" className="drawer-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="kicker">
          {control.family} — {FAMILY_NAMES[control.family]}
        </div>
        <h2>
          {control.id} · {control.title}
        </h2>

        <div className="drawer-section">
          <h3>Status</h3>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <Badge color={CONTROL_STATUS_COLORS[control.status]} label={control.status} />
            <select
              className="select"
              value={control.status}
              onChange={(e) => onStatusChange(e.target.value as ControlStatus)}
              aria-label="Change control status"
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
          <h3>Implementation statement</h3>
          <p className="statement">{control.statement}</p>
        </div>

        <div className="drawer-section">
          <h3>Details</h3>
          <dl className="kv">
            <dt>Owner</dt>
            <dd>{control.owner}</dd>
            <dt>Last reviewed</dt>
            <dd>{formatDate(control.lastReviewed)}</dd>
          </dl>
        </div>

        <div className="drawer-section">
          <h3>Linked evidence ({evidence.length})</h3>
          {evidence.length === 0 ? (
            <p style={{ color: 'var(--ink-3)', fontSize: 13 }}>No evidence linked yet.</p>
          ) : (
            evidence.map((e) => (
              <div key={e.id} className="milestone">
                <span>{e.name}</span>
                <span className="m-due">{e.status}</span>
              </div>
            ))
          )}
        </div>

        <div className="drawer-section">
          <h3>Related POA&M ({poams.length})</h3>
          {poams.length === 0 ? (
            <p style={{ color: 'var(--ink-3)', fontSize: 13 }}>No related POA&M items.</p>
          ) : (
            poams.map((p) => (
              <div key={p.id} className="milestone">
                <span>
                  {p.id}: {p.weakness}
                </span>
                <span className="m-due">{p.status}</span>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  )
}
