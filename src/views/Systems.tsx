import { useStore } from '../state/store'
import { isOpenPoam, readinessScore } from '../lib/metrics'
import { formatDate } from '../lib/format'
import { Meter } from '../components/StatTile'
import { Badge } from '../components/Badge'
import type { AuthorizationStatus, ImpactLevel } from '../types'

const STATUS_COLORS: Record<AuthorizationStatus, string> = {
  ATO: '#0ca30c',
  'ATO with Conditions': '#fab219',
  'In Process': '#d4af37',
  'Not Started': '#77766c',
  Expired: '#d03b3b',
}

const IMPACT_COLORS: Record<ImpactLevel, string> = {
  Low: '#77766c',
  Moderate: '#fab219',
  High: '#ec835a',
}

export function Systems({ onOpenSystem }: { onOpenSystem: (id: string) => void }) {
  const { data } = useStore()

  return (
    <div className="grid grid-2">
      {data.systems.map((sys) => {
        const controls = data.controls.filter((c) => c.systemId === sys.id)
        const score = readinessScore(controls)
        const open = data.poams.filter((p) => p.systemId === sys.id && isOpenPoam(p)).length
        return (
          <div key={sys.id} className="card">
            <div className="card-head" style={{ marginBottom: 8 }}>
              <div>
                <div className="card-title" style={{ fontSize: 16 }}>
                  {sys.name}
                </div>
                <div className="card-sub">
                  {sys.acronym} · {sys.environment}
                </div>
              </div>
              <Badge color={STATUS_COLORS[sys.status]} label={sys.status} />
            </div>
            <p style={{ color: 'var(--ink-2)', fontSize: 13, marginBottom: 14 }}>{sys.description}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              <Badge color={IMPACT_COLORS[sys.impact]} label={`FIPS 199 ${sys.impact}`} />
              <Badge color="var(--gold)" label={`${open} open POA&M`} />
              {sys.targetAtoDate ? (
                <Badge color="var(--gold)" label={`Target ATO ${formatDate(sys.targetAtoDate)}`} />
              ) : null}
              {sys.expirationDate ? (
                <Badge color="var(--gold)" label={`Expires ${formatDate(sys.expirationDate)}`} />
              ) : null}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 24, fontWeight: 650 }}>{score}%</span>
              <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>authorization readiness</span>
            </div>
            <Meter percent={score} label={`${sys.acronym} readiness`} />
            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>Owner: {sys.owner}</span>
              <button type="button" className="btn btn-gold" onClick={() => onOpenSystem(sys.id)}>
                Open dashboard
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
