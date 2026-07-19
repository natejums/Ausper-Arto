export type ImpactLevel = 'Low' | 'Moderate' | 'High'

export type AuthorizationStatus =
  | 'Not Started'
  | 'In Process'
  | 'ATO'
  | 'ATO with Conditions'
  | 'Expired'

export interface System {
  id: string
  name: string
  acronym: string
  impact: ImpactLevel
  status: AuthorizationStatus
  environment: string
  owner: string
  description: string
  authorizationDate?: string
  expirationDate?: string
  targetAtoDate?: string
}

export type ControlStatus =
  | 'Implemented'
  | 'Partially Implemented'
  | 'Planned'
  | 'Not Assessed'
  | 'Not Applicable'

export interface CatalogControl {
  id: string
  family: string
  title: string
}

export interface Control extends CatalogControl {
  systemId: string
  status: ControlStatus
  owner: string
  statement: string
  evidenceIds: string[]
  lastReviewed?: string
}

export type EvidenceStatus = 'Requested' | 'Received' | 'Verified' | 'Expired'

export interface Evidence {
  id: string
  name: string
  type: string
  systemId: string
  status: EvidenceStatus
  owner: string
  collected?: string
  expires?: string
  controlIds: string[]
}

export type PoamSeverity = 'Critical' | 'High' | 'Moderate' | 'Low'

export type PoamStatus = 'Open' | 'In Progress' | 'Completed' | 'Risk Accepted'

export interface Milestone {
  text: string
  due: string
  done: boolean
}

export interface Poam {
  id: string
  systemId: string
  weakness: string
  controlId: string
  severity: PoamSeverity
  status: PoamStatus
  identified: string
  scheduledCompletion: string
  owner: string
  source: string
  milestones: Milestone[]
}

export interface BurndownPoint {
  month: string
  open: number
}

export interface AppData {
  systems: System[]
  controls: Control[]
  evidence: Evidence[]
  poams: Poam[]
  burndown: Record<string, BurndownPoint[]>
}
