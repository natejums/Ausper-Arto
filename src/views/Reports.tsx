import { useStore } from '../state/store'
import { FAMILY_NAMES } from '../data/catalog'
import {
  countByStatus,
  evidenceCoverage,
  evidenceRollup,
  familyRollups,
  isOpenPoam,
  openBySeverity,
  overduePoams,
  readinessScore,
} from '../lib/metrics'
import { formatDate } from '../lib/format'

function plural(n: number, singular: string, pluralForm: string): string {
  return `${n} ${n === 1 ? singular : pluralForm}`
}

/** Executive readiness summary — styled for screen, print-friendly in white. */
export function Reports() {
  const { data, systemId } = useStore()
  const system = data.systems.find((s) => s.id === systemId) ?? data.systems[0]
  const controls = data.controls.filter((c) => c.systemId === system.id)
  const evidence = data.evidence.filter((e) => e.systemId === system.id)
  const poams = data.poams.filter((p) => p.systemId === system.id)

  const today = new Date()
  const score = readinessScore(controls)
  const statusCounts = countByStatus(controls)
  const rollups = familyRollups(controls)
  const severity = openBySeverity(poams)
  const open = poams.filter(isOpenPoam)
  const overdue = overduePoams(poams, today)
  const evRollup = evidenceRollup(evidence)
  const coverage = evidenceCoverage(controls, evidence)

  const generated = today.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button type="button" className="btn btn-gold" onClick={() => window.print()}>
          Print / save as PDF
        </button>
      </div>

      <div className="report">
        <h1>Authorization Readiness Summary</h1>
        <div className="report-meta">
          {system.name} ({system.acronym}) · FIPS 199 {system.impact} · {system.environment}
          <br />
          Generated {generated} by Arto — demonstration data only
        </div>
        <hr className="report-rule" />

        <h2>Executive summary</h2>
        <p>
          {system.acronym} is currently at <strong>{score}% authorization readiness</strong>{' '}
          against its NIST SP 800-53 Rev 5 control baseline.{' '}
          {plural(statusCounts.Implemented, 'control is', 'controls are')} fully implemented,{' '}
          {statusCounts['Partially Implemented']}{' '}
          {statusCounts['Partially Implemented'] === 1 ? 'is' : 'are'} partially implemented,{' '}
          {statusCounts.Planned} {statusCounts.Planned === 1 ? 'is' : 'are'} planned, and{' '}
          {statusCounts['Not Assessed']}{' '}
          {statusCounts['Not Assessed'] === 1 ? 'has' : 'have'} not yet been assessed.{' '}
          {plural(statusCounts['Not Applicable'], 'control is', 'controls are')} documented as not
          applicable.
        </p>
        <p>
          The register carries <strong>{open.length} open POA&M items</strong> ({severity.Critical}{' '}
          critical, {severity.High} high, {severity.Moderate} moderate, {severity.Low} low
          {overdue.length > 0 ? `; ${overdue.length} past scheduled completion` : ''}). Evidence
          coverage stands at <strong>{coverage}%</strong> of applicable controls, with{' '}
          {evRollup.verified} of {evRollup.total} artifacts verified
          {evRollup.expired > 0 ? ` and ${evRollup.expired} expired` : ''}.
        </p>
        {system.targetAtoDate ? (
          <p>
            The target authorization date is <strong>{formatDate(system.targetAtoDate)}</strong>.
          </p>
        ) : null}
        {system.expirationDate ? (
          <p>
            The current authorization expires <strong>{formatDate(system.expirationDate)}</strong>.
          </p>
        ) : null}

        <h2>Control implementation by family</h2>
        <div className="table-wrap">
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
        </div>

        <h2>Open POA&M items</h2>
        {open.length === 0 ? (
          <p>No open POA&M items.</p>
        ) : (
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Weakness</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Scheduled completion</th>
                </tr>
              </thead>
              <tbody>
                {open.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.weakness}</td>
                    <td>{p.severity}</td>
                    <td>{p.status}</td>
                    <td>{formatDate(p.scheduledCompletion)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <h2>Notes</h2>
        <p>
          This summary was generated from the Arto demonstration workspace. All systems, findings,
          personnel, and dates are fictional sample data provided for product evaluation. This
          document is not an assessment result and makes no representation about any real system.
        </p>
      </div>
    </>
  )
}
