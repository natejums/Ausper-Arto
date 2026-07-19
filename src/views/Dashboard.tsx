import { useMemo } from 'react'
import { useStore } from '../state/store'
import {
  daysBetween,
  evidenceCoverage,
  evidenceRollup,
  familyRollups,
  isOpenPoam,
  openBySeverity,
  overduePoams,
  readinessScore,
} from '../lib/metrics'
import { formatDate, parseLocalDate } from '../lib/format'
import { Meter, StatTile } from '../components/StatTile'
import { FamilyStack } from '../components/charts/FamilyStack'
import { Burndown } from '../components/charts/Burndown'
import { SeverityBars } from '../components/charts/SeverityBars'
import { Badge } from '../components/Badge'
import { SEVERITY_COLORS } from '../lib/colors'

export function Dashboard() {
  const { data, systemId } = useStore()
  const system = data.systems.find((s) => s.id === systemId) ?? data.systems[0]

  const controls = useMemo(
    () => data.controls.filter((c) => c.systemId === system.id),
    [data.controls, system.id],
  )
  const evidence = useMemo(
    () => data.evidence.filter((e) => e.systemId === system.id),
    [data.evidence, system.id],
  )
  const poams = useMemo(
    () => data.poams.filter((p) => p.systemId === system.id),
    [data.poams, system.id],
  )

  const today = new Date()
  const score = readinessScore(controls)
  const applicable = controls.filter((c) => c.status !== 'Not Applicable')
  const implemented = applicable.filter((c) => c.status === 'Implemented')
  const rollups = familyRollups(controls)
  const severity = openBySeverity(poams)
  const open = poams.filter(isOpenPoam)
  const overdue = overduePoams(poams, today)
  const evRollup = evidenceRollup(evidence)
  const coverage = evidenceCoverage(controls, evidence)
  const burndown = data.burndown[system.id] ?? []

  const targetDate = system.targetAtoDate ?? system.expirationDate
  const targetLabel = system.targetAtoDate ? 'Days to target ATO' : 'Days to ATO expiration'
  const daysToTarget = targetDate ? daysBetween(today, parseLocalDate(targetDate)) : null

  const upcoming = useMemo(() => {
    const horizon = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30)
    const items: { due: string; text: string; severity?: string }[] = []
    for (const p of poams) {
      if (!isOpenPoam(p)) continue
      for (const m of p.milestones) {
        if (m.done) continue
        const due = parseLocalDate(m.due)
        if (due <= horizon) {
          items.push({ due: m.due, text: `${p.id}: ${m.text}`, severity: p.severity })
        }
      }
    }
    for (const e of evidence) {
      if (!e.expires || e.status === 'Expired') continue
      const exp = parseLocalDate(e.expires)
      if (exp <= horizon) {
        items.push({ due: e.expires, text: `Evidence expiring: ${e.name}` })
      }
    }
    return items.sort((a, b) => a.due.localeCompare(b.due)).slice(0, 8)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [poams, evidence, systemId])

  return (
    <>
      <div className="grid grid-tiles" style={{ marginBottom: 16 }}>
        <div className="card" style={{ gridColumn: 'span 2', minWidth: 260 }}>
          <div className="stat-label">Authorization readiness</div>
          <div className="hero-figure" style={{ marginTop: 8 }}>
            {score}
            <span className="hero-unit">%</span>
          </div>
          <Meter percent={score} label="Authorization readiness" />
          <div className="stat-detail" style={{ marginTop: 10 }}>
            {implemented.length} of {applicable.length} applicable controls fully implemented
            {targetDate ? ` · ${system.targetAtoDate ? 'target ATO' : 'ATO expires'} ${formatDate(targetDate)}` : ''}
          </div>
        </div>
        <StatTile
          label="Open POA&M items"
          value={open.length}
          detail={
            <>
              {overdue.length} overdue · {severity.Critical + severity.High} critical or high
            </>
          }
        />
        <StatTile
          label="Evidence coverage"
          value={`${coverage}%`}
          detail={
            <>
              {evRollup.verified} verified of {evRollup.total} artifacts
              {evRollup.expired > 0 ? ` · ${evRollup.expired} expired` : ''}
            </>
          }
        />
        <StatTile
          label={targetLabel}
          value={daysToTarget !== null ? daysToTarget : '—'}
          detail={targetDate ? formatDate(targetDate) : 'No date set'}
        />
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)', alignItems: 'start' }}>
        <FamilyStack rollups={rollups} />
        <div className="grid" style={{ gap: 16 }}>
          <Burndown points={burndown} />
          <SeverityBars counts={severity} />
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <div>
            <div className="card-title">Due in the next 30 days</div>
            <div className="card-sub">Open milestones and expiring evidence for {system.acronym}</div>
          </div>
        </div>
        {upcoming.length === 0 ? (
          <p style={{ color: 'var(--ink-3)', fontSize: 13 }}>Nothing due in the next 30 days.</p>
        ) : (
          <div>
            {upcoming.map((u) => (
              <div key={`${u.due}-${u.text}`} className="milestone">
                {u.severity ? (
                  <Badge
                    color={SEVERITY_COLORS[u.severity as keyof typeof SEVERITY_COLORS]}
                    label={u.severity}
                  />
                ) : (
                  <Badge color="var(--gold)" label="Evidence" />
                )}
                <span>{u.text}</span>
                <span className="m-due">{formatDate(u.due)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
