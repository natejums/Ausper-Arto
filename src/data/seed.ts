import type {
  AppData,
  Control,
  ControlStatus,
  Evidence,
  Poam,
  System,
} from '../types'
import { CATALOG } from './catalog'

// All data in this file is fictional demonstration data. No real system,
// agency, client, or person is represented.

export const SYSTEMS: System[] = [
  {
    id: 'mmss',
    name: 'Meridian Mission Support System',
    acronym: 'MMSS',
    impact: 'Moderate',
    status: 'In Process',
    environment: 'AWS GovCloud (US)',
    owner: 'D. Reyes (System Owner)',
    description:
      'Case management and mission-support workflows for field operations. Pursuing initial authorization under RMF.',
    targetAtoDate: '2026-11-15',
  },
  {
    id: 'sdx',
    name: 'Sentinel Data Exchange',
    acronym: 'SDX',
    impact: 'High',
    status: 'ATO with Conditions',
    environment: 'Azure Government',
    owner: 'K. Osei (System Owner)',
    description:
      'Inter-agency secure data exchange platform operating under a conditional authorization with active continuous monitoring.',
    authorizationDate: '2025-09-30',
    expirationDate: '2027-09-30',
  },
  {
    id: 'afop',
    name: 'Atlas Field Operations Portal',
    acronym: 'AFOP',
    impact: 'Low',
    status: 'Not Started',
    environment: 'AWS GovCloud (US)',
    owner: 'T. Nguyen (System Owner)',
    description:
      'Lightweight scheduling and reporting portal for regional field teams. Authorization planning is beginning.',
    targetAtoDate: '2027-03-31',
  },
]

interface ControlSeed {
  status: ControlStatus
  owner?: string
  statement?: string
  evidenceIds?: string[]
  lastReviewed?: string
}

const MMSS_OWNERS: Record<string, string> = {
  AC: 'J. Alvarez (ISSO)',
  AT: 'P. Brooks (Training Lead)',
  AU: 'S. Kim (SecOps)',
  CA: 'J. Alvarez (ISSO)',
  CM: 'M. Chen (Platform Eng)',
  CP: 'R. Douglas (Ops Lead)',
  IA: 'S. Kim (SecOps)',
  IR: 'S. Kim (SecOps)',
  MA: 'M. Chen (Platform Eng)',
  MP: 'R. Douglas (Ops Lead)',
  PE: 'Facility CSP Inherited',
  PL: 'J. Alvarez (ISSO)',
  PS: 'H. Patel (HR Security)',
  RA: 'J. Alvarez (ISSO)',
  SA: 'D. Reyes (System Owner)',
  SC: 'M. Chen (Platform Eng)',
  SI: 'S. Kim (SecOps)',
  SR: 'D. Reyes (System Owner)',
}

// Flagship system: strong progress, a visible gap set — a realistic
// "mid-authorization" posture for the demo narrative.
const MMSS_SEED: Record<string, ControlSeed> = {
  'AC-1': {
    status: 'Implemented',
    statement:
      'The Access Control Policy (MER-POL-001) is approved, published to all system staff, and reviewed annually. Procedures cover account lifecycle, enforcement points, and remote access.',
    evidenceIds: ['ev-001'],
    lastReviewed: '2026-05-12',
  },
  'AC-2': {
    status: 'Implemented',
    statement:
      'Accounts are provisioned through the enterprise IdP with documented approval workflow. Quarterly access reviews are performed and recorded; disablement on separation is automated within 4 hours.',
    evidenceIds: ['ev-002', 'ev-003'],
    lastReviewed: '2026-06-03',
  },
  'AC-3': {
    status: 'Implemented',
    statement:
      'Role-based access control is enforced at the application tier and IAM policy layer. Policy-as-code definitions are version-controlled and peer reviewed.',
    evidenceIds: ['ev-003'],
    lastReviewed: '2026-06-03',
  },
  'AC-6': {
    status: 'Partially Implemented',
    statement:
      'Administrative roles are separated from user roles. Privileged access review cadence is defined but the first review cycle has not completed; break-glass account monitoring is being instrumented.',
    evidenceIds: ['ev-003'],
  },
  'AC-17': {
    status: 'Implemented',
    statement:
      'Remote access is permitted only through the agency VPN with phishing-resistant MFA. Session logging is centralized.',
    evidenceIds: ['ev-004'],
    lastReviewed: '2026-04-22',
  },
  'AT-1': { status: 'Implemented', evidenceIds: ['ev-005'], lastReviewed: '2026-03-15' },
  'AT-2': {
    status: 'Implemented',
    statement:
      'All users complete security literacy training before access and annually thereafter. Completion is tracked in the agency LMS.',
    evidenceIds: ['ev-005'],
    lastReviewed: '2026-03-15',
  },
  'AT-3': { status: 'Partially Implemented' },
  'AU-1': { status: 'Implemented', evidenceIds: ['ev-006'], lastReviewed: '2026-05-12' },
  'AU-2': {
    status: 'Implemented',
    statement:
      'Auditable events are defined in the logging standard and generated at the application, container, and cloud-service layers into the central SIEM.',
    evidenceIds: ['ev-007'],
    lastReviewed: '2026-06-10',
  },
  'AU-6': {
    status: 'Partially Implemented',
    statement:
      'SIEM correlation rules cover authentication and privilege events. Weekly review is performed; automated triage for the remaining event classes is in progress.',
    evidenceIds: ['ev-007'],
  },
  'AU-9': { status: 'Implemented', evidenceIds: ['ev-007'], lastReviewed: '2026-06-10' },
  'AU-12': { status: 'Implemented', evidenceIds: ['ev-007'], lastReviewed: '2026-06-10' },
  'CA-1': { status: 'Implemented', evidenceIds: ['ev-008'], lastReviewed: '2026-02-20' },
  'CA-2': {
    status: 'Partially Implemented',
    statement:
      'Independent assessment is scheduled for September 2026. Assessment plan is drafted and under AO review.',
    evidenceIds: ['ev-008'],
  },
  'CA-5': {
    status: 'Implemented',
    statement:
      'POA&M register is maintained in Arto with monthly updates to the AO. Entries carry milestones, owners, and scheduled completion dates.',
    lastReviewed: '2026-07-01',
  },
  'CA-7': { status: 'Partially Implemented' },
  'CM-1': { status: 'Implemented', evidenceIds: ['ev-009'], lastReviewed: '2026-04-05' },
  'CM-2': {
    status: 'Implemented',
    statement:
      'Baseline configurations are defined as infrastructure-as-code and rebuilt on every deployment. Drift detection runs daily.',
    evidenceIds: ['ev-010'],
    lastReviewed: '2026-06-18',
  },
  'CM-6': {
    status: 'Partially Implemented',
    statement:
      'CIS benchmarks applied to compute images; database and container-runtime settings are being brought into the scanned baseline.',
    evidenceIds: ['ev-010'],
  },
  'CM-7': { status: 'Partially Implemented' },
  'CM-8': { status: 'Implemented', evidenceIds: ['ev-011'], lastReviewed: '2026-06-18' },
  'CP-1': { status: 'Implemented', evidenceIds: ['ev-012'], lastReviewed: '2026-01-30' },
  'CP-2': {
    status: 'Partially Implemented',
    statement:
      'Contingency plan is drafted; tabletop exercise is scheduled ahead of assessment. Recovery priorities and RTO/RPO targets are documented.',
    evidenceIds: ['ev-012'],
  },
  'CP-9': { status: 'Implemented', evidenceIds: ['ev-013'], lastReviewed: '2026-05-28' },
  'CP-10': { status: 'Planned' },
  'IA-1': { status: 'Implemented', evidenceIds: ['ev-014'], lastReviewed: '2026-05-12' },
  'IA-2': {
    status: 'Implemented',
    statement:
      'All organizational users authenticate through the enterprise IdP with PIV or phishing-resistant MFA. Local accounts are prohibited by policy and blocked by configuration.',
    evidenceIds: ['ev-014'],
    lastReviewed: '2026-06-03',
  },
  'IA-5': { status: 'Partially Implemented' },
  'IR-1': { status: 'Implemented', evidenceIds: ['ev-015'], lastReviewed: '2026-02-11' },
  'IR-4': { status: 'Partially Implemented', evidenceIds: ['ev-015'] },
  'IR-6': { status: 'Implemented', evidenceIds: ['ev-015'], lastReviewed: '2026-02-11' },
  'IR-8': {
    status: 'Implemented',
    statement:
      'Incident response plan is approved and distributed. Roles, escalation paths, and US-CERT reporting timelines are defined.',
    evidenceIds: ['ev-015'],
    lastReviewed: '2026-02-11',
  },
  'MA-1': { status: 'Implemented', lastReviewed: '2026-03-02' },
  'MA-2': { status: 'Not Assessed' },
  'MP-1': { status: 'Implemented', lastReviewed: '2026-03-02' },
  'MP-2': {
    status: 'Not Applicable',
    statement:
      'The system is fully cloud-hosted with no removable or system-managed physical media within the authorization boundary.',
  },
  'PE-1': {
    status: 'Implemented',
    statement:
      'Physical and environmental protection is inherited from the FedRAMP-authorized cloud service provider. Inheritance is documented in the SSP.',
    lastReviewed: '2026-01-15',
  },
  'PE-2': { status: 'Implemented', lastReviewed: '2026-01-15' },
  'PE-3': { status: 'Implemented', lastReviewed: '2026-01-15' },
  'PL-1': { status: 'Implemented', evidenceIds: ['ev-016'], lastReviewed: '2026-04-19' },
  'PL-2': {
    status: 'Partially Implemented',
    statement:
      'SSP sections for 14 of 18 families are complete in the current draft; remaining sections are in review with control owners.',
    evidenceIds: ['ev-016'],
  },
  'PS-1': { status: 'Implemented', lastReviewed: '2026-03-02' },
  'PS-3': { status: 'Implemented', evidenceIds: ['ev-017'], lastReviewed: '2026-03-02' },
  'RA-1': { status: 'Implemented', evidenceIds: ['ev-018'], lastReviewed: '2026-04-05' },
  'RA-3': { status: 'Partially Implemented', evidenceIds: ['ev-018'] },
  'RA-5': {
    status: 'Implemented',
    statement:
      'Authenticated vulnerability scans run weekly across all components; findings flow into the POA&M process with severity-based remediation timelines.',
    evidenceIds: ['ev-019'],
    lastReviewed: '2026-07-06',
  },
  'SA-1': { status: 'Implemented', lastReviewed: '2026-02-20' },
  'SA-4': { status: 'Not Assessed' },
  'SA-22': { status: 'Planned' },
  'SC-1': { status: 'Implemented', evidenceIds: ['ev-020'], lastReviewed: '2026-05-12' },
  'SC-7': {
    status: 'Partially Implemented',
    statement:
      'Boundary protection is enforced with VPC segmentation, managed firewalls, and a web application firewall. East-west traffic policy refinement is in progress.',
    evidenceIds: ['ev-020'],
  },
  'SC-8': { status: 'Implemented', evidenceIds: ['ev-020'], lastReviewed: '2026-05-12' },
  'SC-12': { status: 'Implemented', evidenceIds: ['ev-021'], lastReviewed: '2026-05-12' },
  'SC-13': {
    status: 'Implemented',
    statement:
      'FIPS-validated cryptographic modules are used for data in transit (TLS 1.2+) and at rest (AES-256 via the cloud KMS).',
    evidenceIds: ['ev-021'],
    lastReviewed: '2026-05-12',
  },
  'SC-28': { status: 'Implemented', evidenceIds: ['ev-021'], lastReviewed: '2026-05-12' },
  'SI-1': { status: 'Implemented', lastReviewed: '2026-04-05' },
  'SI-2': {
    status: 'Partially Implemented',
    statement:
      'Patch pipeline covers OS and container base images within remediation SLAs. Application dependency patching is being automated.',
    evidenceIds: ['ev-019'],
  },
  'SI-3': { status: 'Implemented', lastReviewed: '2026-06-10' },
  'SI-4': { status: 'Partially Implemented', evidenceIds: ['ev-007'] },
  'SR-1': { status: 'Planned' },
  'SR-2': { status: 'Planned' },
  'SR-3': { status: 'Not Assessed' },
}

// Conditional ATO under continuous monitoring: mostly implemented.
const SDX_STATUS: Record<string, ControlStatus> = {
  'AC-6': 'Partially Implemented',
  'CA-7': 'Partially Implemented',
  'CM-7': 'Partially Implemented',
  'SA-22': 'Partially Implemented',
  'SR-3': 'Partially Implemented',
  'MP-2': 'Not Applicable',
}

// Early planning: policies drafted, most technical work ahead.
const AFOP_STATUS: Record<string, ControlStatus> = {
  'AC-1': 'Implemented',
  'AT-1': 'Implemented',
  'AT-2': 'Implemented',
  'AU-1': 'Implemented',
  'CA-1': 'Implemented',
  'CM-1': 'Implemented',
  'CP-1': 'Implemented',
  'IA-1': 'Implemented',
  'IA-2': 'Partially Implemented',
  'IR-1': 'Implemented',
  'MA-1': 'Implemented',
  'MP-1': 'Implemented',
  'MP-2': 'Not Applicable',
  'PE-1': 'Implemented',
  'PE-2': 'Implemented',
  'PE-3': 'Implemented',
  'PL-1': 'Implemented',
  'PL-2': 'Partially Implemented',
  'PS-1': 'Implemented',
  'PS-3': 'Implemented',
  'RA-1': 'Implemented',
  'RA-5': 'Partially Implemented',
  'SA-1': 'Implemented',
  'SC-1': 'Implemented',
  'SC-13': 'Partially Implemented',
  'SI-1': 'Implemented',
  'SI-3': 'Partially Implemented',
  'AC-2': 'Planned',
  'AC-3': 'Planned',
  'AC-6': 'Planned',
  'AC-17': 'Planned',
  'AT-3': 'Planned',
  'AU-2': 'Planned',
  'AU-12': 'Planned',
  'CM-2': 'Planned',
  'CM-8': 'Planned',
  'CP-2': 'Planned',
  'CP-9': 'Planned',
  'IA-5': 'Planned',
  'IR-8': 'Planned',
  'SC-7': 'Planned',
  'SC-8': 'Planned',
  'SI-2': 'Planned',
}

const GENERIC_STATEMENTS: Record<ControlStatus, string> = {
  Implemented:
    'Control is implemented and operating. Detailed implementation statement is maintained in the System Security Plan.',
  'Partially Implemented':
    'Control is partially implemented. Remaining work is tracked with a scheduled completion date.',
  Planned:
    'Implementation is planned. Approach and resources are identified in the authorization roadmap.',
  'Not Assessed':
    'Control has not yet been assessed for this system. Assessment is scheduled as part of package development.',
  'Not Applicable':
    'Control is not applicable to this system. Justification is documented in the System Security Plan.',
}

function buildControls(): Control[] {
  const controls: Control[] = []
  for (const c of CATALOG) {
    const seed = MMSS_SEED[c.id] ?? { status: 'Not Assessed' as ControlStatus }
    controls.push({
      ...c,
      systemId: 'mmss',
      status: seed.status,
      owner: seed.owner ?? MMSS_OWNERS[c.family] ?? 'J. Alvarez (ISSO)',
      statement: seed.statement ?? GENERIC_STATEMENTS[seed.status],
      evidenceIds: seed.evidenceIds ?? [],
      lastReviewed: seed.lastReviewed,
    })
    const sdxStatus = SDX_STATUS[c.id] ?? 'Implemented'
    controls.push({
      ...c,
      systemId: 'sdx',
      status: sdxStatus,
      owner: 'L. Marsh (ISSO)',
      statement: GENERIC_STATEMENTS[sdxStatus],
      evidenceIds: [],
      lastReviewed: '2026-06-30',
    })
    const afopStatus = AFOP_STATUS[c.id] ?? 'Not Assessed'
    controls.push({
      ...c,
      systemId: 'afop',
      status: afopStatus,
      owner: 'A. Whitfield (ISSO)',
      statement: GENERIC_STATEMENTS[afopStatus],
      evidenceIds: [],
    })
  }
  return controls
}

export const EVIDENCE: Evidence[] = [
  { id: 'ev-001', name: 'Access Control Policy (MER-POL-001)', type: 'Policy', systemId: 'mmss', status: 'Verified', owner: 'J. Alvarez', collected: '2026-05-12', expires: '2027-05-12', controlIds: ['AC-1'] },
  { id: 'ev-002', name: 'Q2 2026 Access Review Record', type: 'Review record', systemId: 'mmss', status: 'Verified', owner: 'J. Alvarez', collected: '2026-06-03', expires: '2026-09-03', controlIds: ['AC-2'] },
  { id: 'ev-003', name: 'IAM Policy-as-Code Export', type: 'Configuration', systemId: 'mmss', status: 'Verified', owner: 'M. Chen', collected: '2026-06-03', controlIds: ['AC-2', 'AC-3', 'AC-6'] },
  { id: 'ev-004', name: 'VPN + MFA Architecture Diagram', type: 'Diagram', systemId: 'mmss', status: 'Verified', owner: 'M. Chen', collected: '2026-04-22', controlIds: ['AC-17'] },
  { id: 'ev-005', name: 'FY26 Security Training Completion Report', type: 'Training record', systemId: 'mmss', status: 'Verified', owner: 'P. Brooks', collected: '2026-03-15', expires: '2027-03-15', controlIds: ['AT-1', 'AT-2'] },
  { id: 'ev-006', name: 'Audit and Accountability Policy (MER-POL-004)', type: 'Policy', systemId: 'mmss', status: 'Verified', owner: 'S. Kim', collected: '2026-05-12', expires: '2027-05-12', controlIds: ['AU-1'] },
  { id: 'ev-007', name: 'SIEM Logging Standard + Coverage Matrix', type: 'Configuration', systemId: 'mmss', status: 'Received', owner: 'S. Kim', collected: '2026-06-10', controlIds: ['AU-2', 'AU-6', 'AU-9', 'AU-12', 'SI-4'] },
  { id: 'ev-008', name: 'Security Assessment Plan (Draft)', type: 'Plan', systemId: 'mmss', status: 'Received', owner: 'J. Alvarez', collected: '2026-06-25', controlIds: ['CA-1', 'CA-2'] },
  { id: 'ev-009', name: 'Configuration Management Policy (MER-POL-006)', type: 'Policy', systemId: 'mmss', status: 'Verified', owner: 'M. Chen', collected: '2026-04-05', expires: '2027-04-05', controlIds: ['CM-1'] },
  { id: 'ev-010', name: 'IaC Baseline + Drift Detection Report', type: 'Scan report', systemId: 'mmss', status: 'Verified', owner: 'M. Chen', collected: '2026-06-18', expires: '2026-09-18', controlIds: ['CM-2', 'CM-6'] },
  { id: 'ev-011', name: 'Component Inventory Export (CMDB)', type: 'Inventory', systemId: 'mmss', status: 'Verified', owner: 'M. Chen', collected: '2026-06-18', expires: '2026-12-18', controlIds: ['CM-8'] },
  { id: 'ev-012', name: 'Contingency Plan (Working Draft)', type: 'Plan', systemId: 'mmss', status: 'Received', owner: 'R. Douglas', collected: '2026-05-20', controlIds: ['CP-1', 'CP-2'] },
  { id: 'ev-013', name: 'Backup Job Reports + Restore Test Log', type: 'Test record', systemId: 'mmss', status: 'Verified', owner: 'R. Douglas', collected: '2026-05-28', expires: '2026-08-28', controlIds: ['CP-9'] },
  { id: 'ev-014', name: 'IdP Authentication Configuration Export', type: 'Configuration', systemId: 'mmss', status: 'Verified', owner: 'S. Kim', collected: '2026-06-03', controlIds: ['IA-1', 'IA-2'] },
  { id: 'ev-015', name: 'Incident Response Plan v2.1', type: 'Plan', systemId: 'mmss', status: 'Verified', owner: 'S. Kim', collected: '2026-02-11', expires: '2027-02-11', controlIds: ['IR-1', 'IR-4', 'IR-6', 'IR-8'] },
  { id: 'ev-016', name: 'System Security Plan (Review Draft)', type: 'Plan', systemId: 'mmss', status: 'Received', owner: 'J. Alvarez', collected: '2026-07-01', controlIds: ['PL-1', 'PL-2'] },
  { id: 'ev-017', name: 'Personnel Screening Verification Letter', type: 'Attestation', systemId: 'mmss', status: 'Verified', owner: 'H. Patel', collected: '2026-03-02', expires: '2027-03-02', controlIds: ['PS-3'] },
  { id: 'ev-018', name: 'Risk Assessment Report (Initial)', type: 'Report', systemId: 'mmss', status: 'Received', owner: 'J. Alvarez', collected: '2026-04-30', controlIds: ['RA-1', 'RA-3'] },
  { id: 'ev-019', name: 'Weekly Vulnerability Scan — 2026-07-06', type: 'Scan report', systemId: 'mmss', status: 'Verified', owner: 'S. Kim', collected: '2026-07-06', expires: '2026-08-06', controlIds: ['RA-5', 'SI-2'] },
  { id: 'ev-020', name: 'Network Boundary + WAF Configuration', type: 'Configuration', systemId: 'mmss', status: 'Received', owner: 'M. Chen', collected: '2026-06-20', controlIds: ['SC-1', 'SC-7', 'SC-8'] },
  { id: 'ev-021', name: 'KMS Key Policy + FIPS Module Attestation', type: 'Configuration', systemId: 'mmss', status: 'Verified', owner: 'M. Chen', collected: '2026-05-12', controlIds: ['SC-12', 'SC-13', 'SC-28'] },
  { id: 'ev-022', name: 'Privileged Access Review Procedure (Draft)', type: 'Procedure', systemId: 'mmss', status: 'Requested', owner: 'J. Alvarez', controlIds: ['AC-6'] },
  { id: 'ev-023', name: 'Tabletop Exercise After-Action Report', type: 'Test record', systemId: 'mmss', status: 'Requested', owner: 'R. Douglas', controlIds: ['CP-2', 'IR-4'] },
  { id: 'ev-024', name: '2025 Penetration Test Report', type: 'Report', systemId: 'sdx', status: 'Expired', owner: 'L. Marsh', collected: '2025-08-15', expires: '2026-08-15', controlIds: ['CA-2', 'RA-5'] },
  { id: 'ev-025', name: 'SDX Continuous Monitoring Report — June 2026', type: 'Report', systemId: 'sdx', status: 'Verified', owner: 'L. Marsh', collected: '2026-06-30', expires: '2026-07-31', controlIds: ['CA-7'] },
  { id: 'ev-026', name: 'AFOP Categorization Worksheet (FIPS 199)', type: 'Worksheet', systemId: 'afop', status: 'Verified', owner: 'A. Whitfield', collected: '2026-06-12', controlIds: ['RA-1'] },
]

export const POAMS: Poam[] = [
  {
    id: 'POAM-2026-001',
    systemId: 'mmss',
    weakness: 'Privileged access review cycle not yet completed for administrative roles',
    controlId: 'AC-6',
    severity: 'High',
    status: 'In Progress',
    identified: '2026-03-14',
    scheduledCompletion: '2026-08-15',
    owner: 'J. Alvarez',
    source: 'Internal readiness review',
    milestones: [
      { text: 'Approve privileged access review procedure', due: '2026-07-25', done: false },
      { text: 'Complete first quarterly privileged review', due: '2026-08-15', done: false },
    ],
  },
  {
    id: 'POAM-2026-002',
    systemId: 'mmss',
    weakness: 'Database and container-runtime settings not in scanned configuration baseline',
    controlId: 'CM-6',
    severity: 'Moderate',
    status: 'In Progress',
    identified: '2026-04-02',
    scheduledCompletion: '2026-09-01',
    owner: 'M. Chen',
    source: 'Configuration audit',
    milestones: [
      { text: 'Extend benchmark profiles to database tier', due: '2026-07-30', done: false },
      { text: 'Enable runtime scanning in CI pipeline', due: '2026-08-20', done: false },
    ],
  },
  {
    id: 'POAM-2026-003',
    systemId: 'mmss',
    weakness: 'Contingency plan tabletop exercise not yet performed',
    controlId: 'CP-2',
    severity: 'Moderate',
    status: 'Open',
    identified: '2026-04-18',
    scheduledCompletion: '2026-09-15',
    owner: 'R. Douglas',
    source: 'Internal readiness review',
    milestones: [
      { text: 'Finalize contingency plan draft', due: '2026-08-01', done: false },
      { text: 'Conduct tabletop and record after-action report', due: '2026-09-15', done: false },
    ],
  },
  {
    id: 'POAM-2026-004',
    systemId: 'mmss',
    weakness: 'Application dependency patching is manual; SLA adherence not demonstrable',
    controlId: 'SI-2',
    severity: 'High',
    status: 'In Progress',
    identified: '2026-02-27',
    scheduledCompletion: '2026-08-30',
    owner: 'M. Chen',
    source: 'Vulnerability scan trend',
    milestones: [
      { text: 'Enable automated dependency update pipeline', due: '2026-08-01', done: false },
      { text: 'Demonstrate two SLA-compliant patch cycles', due: '2026-08-30', done: false },
    ],
  },
  {
    id: 'POAM-2026-005',
    systemId: 'mmss',
    weakness: 'East-west network traffic policies incomplete between service tiers',
    controlId: 'SC-7',
    severity: 'Moderate',
    status: 'Open',
    identified: '2026-05-06',
    scheduledCompletion: '2026-10-01',
    owner: 'M. Chen',
    source: 'Architecture review',
    milestones: [
      { text: 'Define tier-to-tier policy matrix', due: '2026-08-10', done: false },
      { text: 'Apply and validate segmentation rules', due: '2026-10-01', done: false },
    ],
  },
  {
    id: 'POAM-2026-006',
    systemId: 'mmss',
    weakness: 'Supply chain risk management plan not yet developed',
    controlId: 'SR-2',
    severity: 'Moderate',
    status: 'Open',
    identified: '2026-05-06',
    scheduledCompletion: '2026-10-15',
    owner: 'D. Reyes',
    source: 'Gap analysis',
    milestones: [
      { text: 'Draft SCRM plan from agency template', due: '2026-09-01', done: false },
      { text: 'Route for AO approval', due: '2026-10-15', done: false },
    ],
  },
  {
    id: 'POAM-2026-007',
    systemId: 'mmss',
    weakness: 'Automated SIEM triage not configured for non-authentication event classes',
    controlId: 'AU-6',
    severity: 'Low',
    status: 'Open',
    identified: '2026-06-11',
    scheduledCompletion: '2026-11-01',
    owner: 'S. Kim',
    source: 'SecOps assessment',
    milestones: [
      { text: 'Prioritize event classes for correlation rules', due: '2026-09-01', done: false },
    ],
  },
  {
    id: 'POAM-2026-008',
    systemId: 'mmss',
    weakness: 'Unsupported library detected in reporting module',
    controlId: 'SA-22',
    severity: 'Critical',
    status: 'In Progress',
    identified: '2026-06-29',
    scheduledCompletion: '2026-07-31',
    owner: 'M. Chen',
    source: 'Weekly vulnerability scan',
    milestones: [
      { text: 'Replace deprecated library with supported release', due: '2026-07-25', done: false },
      { text: 'Regression test and deploy', due: '2026-07-31', done: false },
    ],
  },
  {
    id: 'POAM-2026-009',
    systemId: 'mmss',
    weakness: 'Role-based training records incomplete for two privileged operators',
    controlId: 'AT-3',
    severity: 'Low',
    status: 'Completed',
    identified: '2026-03-20',
    scheduledCompletion: '2026-06-30',
    owner: 'P. Brooks',
    source: 'Training audit',
    milestones: [
      { text: 'Complete role-based modules for identified staff', due: '2026-06-30', done: true },
    ],
  },
  {
    id: 'POAM-2025-114',
    systemId: 'sdx',
    weakness: 'Annual penetration test expired; retest not yet scheduled',
    controlId: 'CA-2',
    severity: 'High',
    status: 'Open',
    identified: '2026-06-15',
    scheduledCompletion: '2026-09-30',
    owner: 'L. Marsh',
    source: 'Continuous monitoring',
    milestones: [
      { text: 'Award retest task order', due: '2026-08-15', done: false },
      { text: 'Complete retest and deliver report', due: '2026-09-30', done: false },
    ],
  },
  {
    id: 'POAM-2025-108',
    systemId: 'sdx',
    weakness: 'Legacy transfer node pending decommission remains in boundary',
    controlId: 'SA-22',
    severity: 'Moderate',
    status: 'In Progress',
    identified: '2025-11-03',
    scheduledCompletion: '2026-08-31',
    owner: 'L. Marsh',
    source: 'AO condition',
    milestones: [
      { text: 'Migrate remaining partners to new gateway', due: '2026-08-01', done: false },
      { text: 'Decommission and remove from inventory', due: '2026-08-31', done: false },
    ],
  },
  {
    id: 'POAM-2025-102',
    systemId: 'sdx',
    weakness: 'Privileged session recording gaps on jump hosts',
    controlId: 'AC-6',
    severity: 'Moderate',
    status: 'Risk Accepted',
    identified: '2025-09-12',
    scheduledCompletion: '2026-12-31',
    owner: 'K. Osei',
    source: 'Assessment finding',
    milestones: [
      { text: 'Compensating monitoring documented and approved by AO', due: '2025-12-15', done: true },
    ],
  },
  {
    id: 'POAM-2026-020',
    systemId: 'afop',
    weakness: 'MFA enrollment incomplete for field user population',
    controlId: 'IA-2',
    severity: 'High',
    status: 'In Progress',
    identified: '2026-06-20',
    scheduledCompletion: '2026-09-30',
    owner: 'A. Whitfield',
    source: 'Readiness assessment',
    milestones: [
      { text: 'Issue authenticators to remaining field staff', due: '2026-08-31', done: false },
    ],
  },
  {
    id: 'POAM-2026-021',
    systemId: 'afop',
    weakness: 'Centralized logging not yet enabled for portal application',
    controlId: 'AU-2',
    severity: 'Moderate',
    status: 'Open',
    identified: '2026-06-20',
    scheduledCompletion: '2026-10-31',
    owner: 'A. Whitfield',
    source: 'Readiness assessment',
    milestones: [
      { text: 'Connect application logs to agency SIEM', due: '2026-10-31', done: false },
    ],
  },
  {
    id: 'POAM-2026-022',
    systemId: 'afop',
    weakness: 'FIPS-validated encryption not confirmed for data at rest',
    controlId: 'SC-13',
    severity: 'Moderate',
    status: 'Open',
    identified: '2026-07-01',
    scheduledCompletion: '2026-11-30',
    owner: 'A. Whitfield',
    source: 'Gap analysis',
    milestones: [
      { text: 'Validate KMS configuration against FIPS requirements', due: '2026-10-15', done: false },
    ],
  },
]

const BURNDOWN: AppData['burndown'] = {
  mmss: [
    { month: '2026-01', open: 19 },
    { month: '2026-02', open: 22 },
    { month: '2026-03', open: 20 },
    { month: '2026-04', open: 17 },
    { month: '2026-05', open: 14 },
    { month: '2026-06', open: 11 },
    { month: '2026-07', open: 8 },
  ],
  sdx: [
    { month: '2026-01', open: 6 },
    { month: '2026-02', open: 5 },
    { month: '2026-03', open: 5 },
    { month: '2026-04', open: 4 },
    { month: '2026-05', open: 3 },
    { month: '2026-06', open: 3 },
    { month: '2026-07', open: 2 },
  ],
  afop: [
    { month: '2026-01', open: 0 },
    { month: '2026-02', open: 0 },
    { month: '2026-03', open: 0 },
    { month: '2026-04', open: 0 },
    { month: '2026-05', open: 0 },
    { month: '2026-06', open: 2 },
    { month: '2026-07', open: 3 },
  ],
}

export function buildSeedData(): AppData {
  return {
    systems: SYSTEMS,
    controls: buildControls(),
    evidence: EVIDENCE,
    poams: POAMS,
    burndown: BURNDOWN,
  }
}
