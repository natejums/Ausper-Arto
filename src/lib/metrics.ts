import type { Control, ControlStatus, Evidence, Poam, PoamSeverity } from '../types'
import { FAMILIES } from '../data/catalog'
import { parseLocalDate } from './format'

export const STATUS_WEIGHTS: Record<ControlStatus, number> = {
  Implemented: 1,
  'Partially Implemented': 0.5,
  Planned: 0,
  'Not Assessed': 0,
  'Not Applicable': 0,
}

/** Percent (0–100) of applicable control weight satisfied. */
export function readinessScore(controls: Control[]): number {
  const applicable = controls.filter((c) => c.status !== 'Not Applicable')
  if (applicable.length === 0) return 0
  const earned = applicable.reduce((sum, c) => sum + STATUS_WEIGHTS[c.status], 0)
  return Math.round((earned / applicable.length) * 100)
}

export interface FamilyRollup {
  family: string
  implemented: number
  partial: number
  planned: number
  notAssessed: number
  notApplicable: number
  total: number
}

export function familyRollups(controls: Control[]): FamilyRollup[] {
  const byFamily = new Map<string, FamilyRollup>()
  for (const f of FAMILIES) {
    byFamily.set(f, {
      family: f,
      implemented: 0,
      partial: 0,
      planned: 0,
      notAssessed: 0,
      notApplicable: 0,
      total: 0,
    })
  }
  for (const c of controls) {
    const r = byFamily.get(c.family)
    if (!r) continue
    r.total += 1
    switch (c.status) {
      case 'Implemented':
        r.implemented += 1
        break
      case 'Partially Implemented':
        r.partial += 1
        break
      case 'Planned':
        r.planned += 1
        break
      case 'Not Assessed':
        r.notAssessed += 1
        break
      case 'Not Applicable':
        r.notApplicable += 1
        break
    }
  }
  return [...byFamily.values()].filter((r) => r.total > 0)
}

export function countByStatus(controls: Control[]): Record<ControlStatus, number> {
  const counts: Record<ControlStatus, number> = {
    Implemented: 0,
    'Partially Implemented': 0,
    Planned: 0,
    'Not Assessed': 0,
    'Not Applicable': 0,
  }
  for (const c of controls) counts[c.status] += 1
  return counts
}

export const SEVERITY_ORDER: PoamSeverity[] = ['Critical', 'High', 'Moderate', 'Low']

export function isOpenPoam(p: Poam): boolean {
  return p.status === 'Open' || p.status === 'In Progress'
}

export function openBySeverity(poams: Poam[]): Record<PoamSeverity, number> {
  const counts: Record<PoamSeverity, number> = { Critical: 0, High: 0, Moderate: 0, Low: 0 }
  for (const p of poams) {
    if (isOpenPoam(p)) counts[p.severity] += 1
  }
  return counts
}

/** Overdue = still open after its scheduled-completion day has fully passed (local time). */
export function isPoamOverdue(p: Poam, today: Date): boolean {
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return isOpenPoam(p) && parseLocalDate(p.scheduledCompletion) < startOfToday
}

export function overduePoams(poams: Poam[], today: Date): Poam[] {
  return poams.filter((p) => isPoamOverdue(p, today))
}

export interface EvidenceRollup {
  verified: number
  received: number
  requested: number
  expired: number
  total: number
}

export function evidenceRollup(evidence: Evidence[]): EvidenceRollup {
  const r: EvidenceRollup = { verified: 0, received: 0, requested: 0, expired: 0, total: evidence.length }
  for (const e of evidence) {
    if (e.status === 'Verified') r.verified += 1
    else if (e.status === 'Received') r.received += 1
    else if (e.status === 'Requested') r.requested += 1
    else r.expired += 1
  }
  return r
}

/** Percent of applicable controls linked to at least one verified evidence artifact. */
export function evidenceCoverage(controls: Control[], evidence: Evidence[]): number {
  const verifiedByControl = new Set<string>()
  for (const e of evidence) {
    if (e.status !== 'Verified') continue
    for (const cid of e.controlIds) verifiedByControl.add(`${e.systemId}:${cid}`)
  }
  const applicable = controls.filter((c) => c.status !== 'Not Applicable')
  if (applicable.length === 0) return 0
  const covered = applicable.filter((c) => verifiedByControl.has(`${c.systemId}:${c.id}`))
  return Math.round((covered.length / applicable.length) * 100)
}

export function daysBetween(from: Date, to: Date): number {
  return Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24))
}
