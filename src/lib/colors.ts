import type { ControlStatus, EvidenceStatus, PoamSeverity, PoamStatus } from '../types'

// Mark colors validated for >=3:1 contrast against the chart surface (#14161a).
export const CONTROL_STATUS_COLORS: Record<ControlStatus, string> = {
  Implemented: '#0ca30c',
  'Partially Implemented': '#fab219',
  Planned: '#ec835a',
  'Not Assessed': '#77766c',
  'Not Applicable': '#4a4d55',
}

export const SEVERITY_COLORS: Record<PoamSeverity, string> = {
  Critical: '#d03b3b',
  High: '#ec835a',
  Moderate: '#fab219',
  Low: '#0ca30c',
}

export const EVIDENCE_STATUS_COLORS: Record<EvidenceStatus, string> = {
  Verified: '#0ca30c',
  Received: '#fab219',
  Requested: '#77766c',
  Expired: '#d03b3b',
}

export const POAM_STATUS_COLORS: Record<PoamStatus, string> = {
  Open: '#ec835a',
  'In Progress': '#fab219',
  Completed: '#0ca30c',
  'Risk Accepted': '#77766c',
}

export const GOLD = '#d4af37'
