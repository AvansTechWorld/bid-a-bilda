export type OrgType = 'owner' | 'supplier' | 'contractor' | 'architect' | 'evaluator' | 'admin'
export type Role = 'owner' | 'architect' | 'supplier' | 'contractor' | 'evaluator' | 'admin'

export interface Organisation {
  id: string
  name: string
  type: OrgType
  registrationNo: string
  taxClearance: boolean
  taxClearanceExpiry: string
  financialStatements: boolean
  debtFlag: boolean
  debtNote?: string
  verified: boolean
  verifiedBy?: string
  verifiedAt?: string
  contact: string
  phone: string
  email: string
  address: string
  province: string
  localContentPercent: number
  bankName?: string
}

export interface User {
  id: string
  name: string
  email: string
  role: Role
  orgId: string
  mfa: boolean
}

export type ProjectStatus =
  | 'draft'
  | 'published'
  | 'bidding'
  | 'closed'
  | 'screened'
  | 'scored'
  | 'awarded'

export interface ProjectRequirements {
  ownershipRule: 'national-only' | 'local-content-50' | 'open'
  localContentMin: number
  taxClearanceRequired: boolean
  financialStatementsRequired: boolean
  debtCheck: boolean
  budgetCapEnforced: boolean
  tenderValidityDays: number
  biddingPeriodDays: number
}

export interface Project {
  id: string
  code: string
  name: string
  description: string
  ownerOrgId: string
  architectOrgId?: string
  location: string
  province: string
  budgetCap: number
  currency: string
  status: ProjectStatus
  createdAt: string
  publishedAt?: string
  biddingClosesAt?: string
  openedAt?: string
  awardedAt?: string
  requirements: ProjectRequirements
  category: string
}

export interface CatalogItem {
  id: string
  supplierOrgId: string
  code: string
  name: string
  category: string
  unit: string
  price: number
  currency: string
  validityFrom: string
  validityTo: string
  approved: boolean
}

export interface BoQItem {
  id: string
  projectId: string
  code: string
  description: string
  unit: string
  quantity: number
  catalogItemId?: string
  notes?: string
}

export interface QuoteLine {
  boqItemId: string
  unitPrice: number
  quantity: number
  total: number
  catalogItemId?: string
}

export interface Quote {
  id: string
  projectId: string
  contractorOrgId: string
  lines: QuoteLine[]
  labour: number
  overhead: number
  contingency: number
  total: number
  submittedAt: string
  sealed: boolean
  openedAt?: string
}

export interface ComplianceCheck {
  rule: string
  label: string
  passed: boolean
  reason: string
  weight: number
}

export interface ComplianceResult {
  bidId: string
  passed: boolean
  checks: ComplianceCheck[]
  screenedAt: string
  screenedBy: string
}

export interface Bid {
  id: string
  projectId: string
  contractorOrgId: string
  quoteId: string
  submittedAt: string
  openedAt?: string
  compliance?: ComplianceResult
  technicalScore?: number
  priceScore?: number
  totalScore?: number
  rank?: number
  status: 'submitted' | 'opened' | 'screened' | 'scored' | 'awarded' | 'rejected'
  notes?: string
}

export interface Evaluation {
  projectId: string
  techWeight: number
  priceWeight: number
  evaluatedAt: string
  evaluatedBy: string
  bids: { bidId: string; techScore: number; priceScore: number; totalScore: number; rank: number }[]
}

export interface Award {
  projectId: string
  bidId: string
  contractorOrgId: string
  amount: number
  awardedAt: string
  awardedBy: string
  tenderPackRef: string
  notes?: string
}

export interface AuditEntry {
  id: string
  at: string
  actor: string
  role: Role
  action: string
  entity: string
  entityId?: string
  details: string
  ip?: string
}

export interface Notification {
  id: string
  at: string
  toUserId?: string
  toOrgId?: string
  channel: 'email' | 'sms' | 'in-app'
  title: string
  body: string
  read: boolean
}

export interface Rule {
  id: string
  name: string
  description: string
  category: 'ownership' | 'registration' | 'tax' | 'financial' | 'debt' | 'budget' | 'documents'
  threshold?: number
  enabled: boolean
  configurable: boolean
}
