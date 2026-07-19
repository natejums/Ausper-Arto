import { useMemo, useState } from 'react'
import { useStore } from '../state/store'
import { EVIDENCE_STATUS_COLORS } from '../lib/colors'
import { evidenceRollup } from '../lib/metrics'
import { formatDate, parseLocalDate } from '../lib/format'
import { Badge } from '../components/Badge'
import { StatTile } from '../components/StatTile'
import type { EvidenceStatus } from '../types'

const ALL_STATUSES: EvidenceStatus[] = ['Requested', 'Received', 'Verified', 'Expired']

export function EvidenceView() {
  const { data, systemId, setEvidenceStatus } = useStore()
  const [status, setStatus] = useState('all')

  const evidence = useMemo(
    () =>
      data.evidence
        .filter((e) => e.systemId === systemId)
        .filter((e) => status === 'all' || e.status === status),
    [data.evidence, systemId, status],
  )
  const rollup = evidenceRollup(data.evidence.filter((e) => e.systemId === systemId))

  const today = new Date()
  const soon = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30)

  return (
    <>
      <div className="grid grid-tiles" style={{ marginBottom: 16 }}>
        <StatTile label="Verified" value={rollup.verified} detail="Assessor-ready artifacts" />
        <StatTile label="Received" value={rollup.received} detail="Awaiting verification" />
        <StatTile label="Requested" value={rollup.requested} detail="Outstanding requests" />
        <StatTile label="Expired" value={rollup.expired} detail="Needs recollection" />
      </div>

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
          {evidence.length} artifacts
        </span>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Artifact</th>
                <th>Type</th>
                <th>Status</th>
                <th>Owner</th>
                <th>Collected</th>
                <th>Expires</th>
                <th>Controls</th>
              </tr>
            </thead>
            <tbody>
              {evidence.map((e) => {
                const expiringSoon =
                  e.expires && e.status !== 'Expired' && parseLocalDate(e.expires) <= soon
                return (
                  <tr key={e.id}>
                    <td style={{ maxWidth: 320 }}>{e.name}</td>
                    <td style={{ color: 'var(--ink-2)' }}>{e.type}</td>
                    <td>
                      <select
                        className="select"
                        style={{ padding: '4px 8px', fontSize: 12 }}
                        value={e.status}
                        onChange={(ev) => setEvidenceStatus(e.id, ev.target.value as EvidenceStatus)}
                        aria-label={`Status for ${e.name}`}
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={{ color: 'var(--ink-2)' }}>{e.owner}</td>
                    <td style={{ color: 'var(--ink-3)' }}>{formatDate(e.collected)}</td>
                    <td style={{ color: expiringSoon ? 'var(--warn)' : 'var(--ink-3)' }}>
                      {formatDate(e.expires)}
                      {expiringSoon ? ' ⚠' : ''}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {e.controlIds.map((cid) => (
                          <Badge key={cid} color={EVIDENCE_STATUS_COLORS[e.status]} label={cid} />
                        ))}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {evidence.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ color: 'var(--ink-3)', textAlign: 'center', padding: 24 }}>
                    No evidence artifacts for this system yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
