import type {
  Organisation, User, Project, CatalogItem, BoQItem, Quote, QuoteLine,
  Bid, ComplianceResult, Evaluation, Award, AuditEntry, Notification, Rule,
} from './types'
import { screenBid, scoreBids, round2 } from './workflow'

export const seedVersion = 4

export const organisations: Organisation[] = [
  { id: 'org-ncdc', name: 'National Capital District Commission', type: 'owner', registrationNo: 'NCDC-GOV-001', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-10', contact: 'City Manager Office', phone: '+675 325 6444', email: 'procurement@ncdc.gov.pg', address: 'City Hall, Waigani', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-dow', name: 'Department of Works & Highways', type: 'owner', registrationNo: 'DOW-GOV-014', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-10', contact: 'Secretary', phone: '+675 301 2000', email: 'procurement@works.gov.pg', address: 'Morauta Haus, Waigani', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-health', name: 'National Department of Health', type: 'owner', registrationNo: 'NDOH-GOV-022', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-02-01', contact: 'Procurement Unit', phone: '+675 301 3800', email: 'procurement@health.gov.pg', address: 'Aopi Centre, Waigani', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-waterpng', name: 'Water PNG Limited', type: 'owner', registrationNo: 'WPNGL-STAT-003', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-02-15', contact: 'Procurement Manager', phone: '+675 325 1200', email: 'procurement@waterpng.com.pg', address: 'Water PNG HQ, Konedobu', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-npc', name: 'National Procurement Commission', type: 'evaluator', registrationNo: 'NPC-GOV-000', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-01', contact: 'TFEC Secretariat', phone: '+675 323 6000', email: 'tfec@npc.gov.pg', address: 'NPC Tower, Waigani', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-architect', name: 'Meyer Shircore & Associates', type: 'architect', registrationNo: 'BOA-REG-041', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-20', contact: 'Principal Architect', phone: '+675 323 1100', email: 'info@msa.com.pg', address: 'Section 54, Lot 12, Boroko', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-brianbell', name: 'Brian Bell & Company Ltd', type: 'supplier', registrationNo: 'IPA-1-12345', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-15', contact: 'Sales Manager', phone: '+675 325 6666', email: 'trade@brianbell.com.pg', address: 'Brian Bell Plaza, Boroko', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-hardwarehaus', name: 'Hardware Haus (PNG) Ltd', type: 'supplier', registrationNo: 'IPA-1-23456', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-15', contact: 'Trade Desk', phone: '+675 325 8888', email: 'trade@hardwarehaus.com.pg', address: 'Hardware Haus, Gordon', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-rh', name: 'R H (PNG) Limited', type: 'supplier', registrationNo: 'IPA-1-34567', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-18', contact: 'Trade Sales', phone: '+675 325 4444', email: 'trade@rh.com.pg', address: 'RH Waigani', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-papindo', name: 'Papindo Trading Company', type: 'supplier', registrationNo: 'IPA-1-45678', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-18', contact: 'Procurement Desk', phone: '+675 472 1234', email: 'trade@papindo.com.pg', address: 'Papindo Lae', province: 'Morobe', localContentPercent: 100 },
  { id: 'org-tininga', name: 'Tininga Limited', type: 'supplier', registrationNo: 'IPA-1-56789', taxClearance: true, taxClearanceExpiry: '2026-12-31', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-20', contact: 'Trade Counter', phone: '+675 472 5678', email: 'trade@tininga.com.pg', address: 'Tininga, Lae', province: 'Morobe', localContentPercent: 100 },
  { id: 'org-kumul', name: 'Kumul Construction Ltd', type: 'contractor', registrationNo: 'IPA-2-11111', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-25', contact: 'Managing Director', phone: '+675 325 9001', email: 'md@kumulconstruction.com.pg', address: 'Section 12, Lot 5, Hohola', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-hbs', name: 'HBS Construction (PNG) Ltd', type: 'contractor', registrationNo: 'IPA-2-22222', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-25', contact: 'Director', phone: '+675 325 9002', email: 'info@hbs.com.pg', address: 'Gordons, Port Moresby', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-niugini', name: 'Niugini Builders Ltd', type: 'contractor', registrationNo: 'IPA-2-33333', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-26', contact: 'General Manager', phone: '+675 472 9003', email: 'gm@niuginibuilders.com.pg', address: 'Top Town, Lae', province: 'Morobe', localContentPercent: 100 },
  { id: 'org-elcom', name: 'Elcom Construction Ltd', type: 'contractor', registrationNo: 'IPA-2-44444', taxClearance: true, taxClearanceExpiry: '2026-09-30', financialStatements: false, debtFlag: true, debtNote: 'Outstanding loan of K 2.4M with BSP; creditor petition filed 2026-03-12. Company in serious debt.', verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-27', contact: 'Director', phone: '+675 325 9004', email: 'info@elcom.com.pg', address: 'Boroko, Port Moresby', province: 'National Capital District', localContentPercent: 100 },
  { id: 'org-pacific', name: 'Pacific Infrastructure (PNG) Ltd', type: 'contractor', registrationNo: 'IPA-2-55555', taxClearance: true, taxClearanceExpiry: '2027-06-30', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-28', contact: 'Country Manager', phone: '+675 325 9005', email: 'cm@pacificinfra.com.pg', address: 'Town, Port Moresby', province: 'National Capital District', localContentPercent: 62 },
  { id: 'org-admin', name: 'Bid a Bilda Platform Operator', type: 'admin', registrationNo: 'PLAT-OP-001', taxClearance: true, taxClearanceExpiry: '2027-12-31', financialStatements: true, debtFlag: false, verified: true, verifiedBy: 'admin-1', verifiedAt: '2026-01-01', contact: 'Platform Admin', phone: '+675 7000 0000', email: 'admin@bidabilda.com.pg', address: 'Port Moresby', province: 'National Capital District', localContentPercent: 100 },
]

export const users: User[] = [
  { id: 'u-owner', name: 'Sarah Kila', email: 'sarah.kila@ncdc.gov.pg', role: 'owner', orgId: 'org-ncdc', mfa: true },
  { id: 'u-arch', name: 'John Kuri', email: 'john.kuri@msa.com.pg', role: 'architect', orgId: 'org-architect', mfa: true },
  { id: 'u-supplier', name: 'Mary Oa', email: 'mary.oa@brianbell.com.pg', role: 'supplier', orgId: 'org-brianbell', mfa: false },
  { id: 'u-contractor', name: 'Peter Tau', email: 'peter.tau@kumulconstruction.com.pg', role: 'contractor', orgId: 'org-kumul', mfa: true },
  { id: 'u-evaluator', name: 'David Mota', email: 'david.mota@npc.gov.pg', role: 'evaluator', orgId: 'org-npc', mfa: true },
  { id: 'u-admin', name: 'Platform Administrator', email: 'admin@bidabilda.com.pg', role: 'admin', orgId: 'org-admin', mfa: true },
]

const baseRequirements = {
  ownershipRule: 'national-only' as const,
  localContentMin: 100,
  taxClearanceRequired: true,
  financialStatementsRequired: true,
  debtCheck: true,
  budgetCapEnforced: true,
  tenderValidityDays: 90,
  biddingPeriodDays: 30,
}

export const projects: Project[] = [
  {
    id: 'proj-boroko', code: 'NCDC-2026-001', name: 'Boroko Market Redevelopment',
    description: 'Redevelopment of the Boroko open market into a modern two-storey market building with 320 vendor stalls, cold storage, waste management and a basement car park.',
    ownerOrgId: 'org-ncdc', architectOrgId: 'org-architect', location: 'Boroko, Port Moresby', province: 'National Capital District',
    budgetCap: 10000000, currency: 'PGK', status: 'awarded', createdAt: '2026-09-01T08:00:00+10:00',
    publishedAt: '2026-09-15T09:00:00+10:00', biddingClosesAt: '2026-10-15T16:00:00+10:00',
    openedAt: '2026-10-15T16:05:00+10:00', awardedAt: '2026-10-28T10:00:00+10:00',
    category: 'Building construction', requirements: { ...baseRequirements },
  },
  {
    id: 'proj-lae', code: 'DOW-2026-014', name: 'Lae Port Access Road Upgrade',
    description: 'Upgrade of 4.2 km of access road to Lae Port including drainage, pavement rehabilitation and street lighting.',
    ownerOrgId: 'org-dow', architectOrgId: 'org-architect', location: 'Lae', province: 'Morobe',
    budgetCap: 4500000, currency: 'PGK', status: 'bidding', createdAt: '2026-10-01T08:00:00+10:00',
    publishedAt: '2026-11-24T09:00:00+10:00', biddingClosesAt: '2026-12-24T16:00:00+10:00',
    category: 'Roads & drainage',
    requirements: { ...baseRequirements, ownershipRule: 'local-content-50', localContentMin: 50, biddingPeriodDays: 30 },
  },
  {
    id: 'proj-goroka', code: 'NDOH-2026-022', name: 'Goroka Hospital New Wing',
    description: 'Construction of a new 60-bed inpatient wing with operating theatre, maternity and paediatric wards.',
    ownerOrgId: 'org-health', architectOrgId: 'org-architect', location: 'Goroka', province: 'Eastern Highlands',
    budgetCap: 7200000, currency: 'PGK', status: 'published', createdAt: '2026-10-10T08:00:00+10:00',
    publishedAt: '2026-12-01T09:00:00+10:00', biddingClosesAt: '2027-01-09T16:00:00+10:00',
    category: 'Health facilities', requirements: { ...baseRequirements },
  },
  {
    id: 'proj-alotau', code: 'DOW-2026-031', name: 'Alotau Wharf Rehabilitation',
    description: 'Rehabilitation of Alotau wharf including piling, deck replacement and fendering.',
    ownerOrgId: 'org-dow', location: 'Alotau', province: 'Milne Bay',
    budgetCap: 2900000, currency: 'PGK', status: 'screened', createdAt: '2026-08-15T08:00:00+10:00',
    publishedAt: '2026-09-01T09:00:00+10:00', biddingClosesAt: '2026-10-01T16:00:00+10:00',
    openedAt: '2026-10-01T16:05:00+10:00',
    category: 'Marine works', requirements: { ...baseRequirements },
  },
  {
    id: 'proj-madang', code: 'WPNGL-2026-003', name: 'Madang Township Water Supply Extension',
    description: 'Extension of reticulated water supply to new settlements in Madang, including 8 km of pipe, 2 pump stations and 4 reservoirs.',
    ownerOrgId: 'org-waterpng', location: 'Madang', province: 'Madang',
    budgetCap: 3800000, currency: 'PGK', status: 'draft', createdAt: '2026-11-01T08:00:00+10:00',
    category: 'Water & sanitation', requirements: { ...baseRequirements },
  },
]

const items = [
  ['ITM-001', 'Cement (OPC) 50kg bag', 'Cement', 'bag', 48.5],
  ['ITM-002', 'Reinforcement bar 12mm (per tonne)', 'Steel', 'tonne', 4850.0],
  ['ITM-003', 'Reinforcement bar 16mm (per tonne)', 'Steel', 'tonne', 4920.0],
  ['ITM-004', 'Concrete hollow block 150mm', 'Masonry', 'each', 6.8],
  ['ITM-005', 'Concrete hollow block 200mm', 'Masonry', 'each', 9.5],
  ['ITM-006', 'Ready-mix concrete 25MPa (per m3)', 'Concrete', 'm3', 385.0],
  ['ITM-007', 'Roofing iron 0.42mm (per sheet 3m)', 'Roofing', 'sheet', 62.0],
  ['ITM-008', 'Plywood 12mm (per sheet)', 'Timber', 'sheet', 95.0],
  ['ITM-009', 'Timber 50x100 (per m)', 'Timber', 'm', 8.5],
  ['ITM-010', 'PVC pipe 100mm (per 6m length)', 'Plumbing', 'length', 78.0],
  ['ITM-011', 'Electrical cable 2.5mm2 (per 100m)', 'Electrical', 'roll', 320.0],
  ['ITM-012', 'Paint (exterior) 20L', 'Paint', 'drum', 285.0],
  ['ITM-013', 'Steel door frame (standard)', 'Doors', 'each', 340.0],
  ['ITM-014', 'Aluminium window 1200x900', 'Windows', 'each', 480.0],
  ['ITM-015', 'Ceramic floor tile 300x300', 'Tiles', 'm2', 42.0],
  ['ITM-016', 'Sanitary ware set (toilet + basin)', 'Plumbing', 'set', 1250.0],
  ['ITM-017', 'Electrical switchboard 3-phase', 'Electrical', 'each', 2850.0],
  ['ITM-018', 'Water tank 5000L poly', 'Plumbing', 'each', 3200.0],
  ['ITM-019', 'Aggregate 20mm (per m3)', 'Concrete', 'm3', 165.0],
  ['ITM-020', 'Sand (river) (per m3)', 'Concrete', 'm3', 145.0],
] as const

export const catalog: CatalogItem[] = []
const supplierOrgs = ['org-brianbell', 'org-hardwarehaus', 'org-rh', 'org-papindo', 'org-tininga']
supplierOrgs.forEach((supplierOrgId, si) => {
  items.forEach(([code, name, category, unit, price], i) => {
    const p = Math.round(price * (0.97 + si * 0.012 + (i % 3) * 0.005) * 100) / 100
    catalog.push({
      id: `cat-${supplierOrgId}-${code}`,
      supplierOrgId,
      code,
      name,
      category,
      unit,
      price: p,
      currency: 'PGK',
      validityFrom: '2026-09-01',
      validityTo: '2027-03-31',
      approved: true,
    })
  })
})

type LineSeed = { code: string; description: string; unit: string; quantity: number; item?: string }

function boqFor(projectId: string, lines: LineSeed[]): BoQItem[] {
  return lines.map((l, i) => ({
    id: `boq-${projectId}-${i + 1}`,
    projectId,
    code: l.code,
    description: l.description,
    unit: l.unit,
    quantity: l.quantity,
    catalogItemId: l.item ? `cat-org-brianbell-${l.item}` : undefined,
  }))
}

export const boq: BoQItem[] = [
  ...boqFor('proj-boroko', [
    { code: '1.1', description: 'Site clearing and earthworks', unit: 'lump sum', quantity: 1 },
    { code: '2.1', description: 'Ready-mix concrete 25MPa', unit: 'm3', quantity: 420, item: 'ITM-006' },
    { code: '2.2', description: 'Reinforcement bar 12mm', unit: 'tonne', quantity: 38, item: 'ITM-002' },
    { code: '2.3', description: 'Reinforcement bar 16mm', unit: 'tonne', quantity: 24, item: 'ITM-003' },
    { code: '3.1', description: 'Concrete hollow block 200mm', unit: 'each', quantity: 18500, item: 'ITM-005' },
    { code: '3.2', description: 'Cement (OPC) 50kg bag', unit: 'bag', quantity: 2600, item: 'ITM-001' },
    { code: '4.1', description: 'Roofing iron 0.42mm', unit: 'sheet', quantity: 1450, item: 'ITM-007' },
    { code: '4.2', description: 'Plywood 12mm', unit: 'sheet', quantity: 320, item: 'ITM-008' },
    { code: '5.1', description: 'Electrical cable 2.5mm2', unit: 'roll', quantity: 48, item: 'ITM-011' },
    { code: '5.2', description: 'Electrical switchboard 3-phase', unit: 'each', quantity: 4, item: 'ITM-017' },
    { code: '6.1', description: 'PVC pipe 100mm', unit: 'length', quantity: 95, item: 'ITM-010' },
    { code: '6.2', description: 'Sanitary ware set', unit: 'set', quantity: 12, item: 'ITM-016' },
    { code: '6.3', description: 'Water tank 5000L poly', unit: 'each', quantity: 2, item: 'ITM-018' },
    { code: '7.1', description: 'Ceramic floor tile 300x300', unit: 'm2', quantity: 1800, item: 'ITM-015' },
    { code: '7.2', description: 'Paint (exterior) 20L', unit: 'drum', quantity: 85, item: 'ITM-012' },
    { code: '8.1', description: 'Steel door frame (standard)', unit: 'each', quantity: 28, item: 'ITM-013' },
    { code: '8.2', description: 'Aluminium window 1200x900', unit: 'each', quantity: 64, item: 'ITM-014' },
    { code: '9.1', description: 'Aggregate 20mm', unit: 'm3', quantity: 260, item: 'ITM-019' },
    { code: '9.2', description: 'Sand (river)', unit: 'm3', quantity: 320, item: 'ITM-020' },
    { code: '10.1', description: 'Timber 50x100', unit: 'm', quantity: 1200, item: 'ITM-009' },
  ]),
  ...boqFor('proj-lae', [
    { code: '1.1', description: 'Traffic management and site establishment', unit: 'lump sum', quantity: 1 },
    { code: '2.1', description: 'Aggregate 20mm base course', unit: 'm3', quantity: 900, item: 'ITM-019' },
    { code: '2.2', description: 'Sand (river) bedding', unit: 'm3', quantity: 400, item: 'ITM-020' },
    { code: '3.1', description: 'Ready-mix concrete 25MPa for kerbs', unit: 'm3', quantity: 180, item: 'ITM-006' },
    { code: '3.2', description: 'Reinforcement bar 12mm', unit: 'tonne', quantity: 22, item: 'ITM-002' },
    { code: '4.1', description: 'PVC stormwater pipe 100mm', unit: 'length', quantity: 300, item: 'ITM-010' },
    { code: '5.1', description: 'Street lighting cable 2.5mm2', unit: 'roll', quantity: 30, item: 'ITM-011' },
    { code: '5.2', description: 'Electrical switchboard 3-phase', unit: 'each', quantity: 2, item: 'ITM-017' },
    { code: '6.1', description: 'Road marking paint', unit: 'drum', quantity: 20, item: 'ITM-012' },
    { code: '7.1', description: 'Formwork timber 50x100', unit: 'm', quantity: 400, item: 'ITM-009' },
  ]),
  ...boqFor('proj-goroka', [
    { code: '1.1', description: 'Site works and excavation', unit: 'lump sum', quantity: 1 },
    { code: '2.1', description: 'Ready-mix concrete 25MPa', unit: 'm3', quantity: 500, item: 'ITM-006' },
    { code: '2.2', description: 'Reinforcement bar 12mm', unit: 'tonne', quantity: 45, item: 'ITM-002' },
    { code: '2.3', description: 'Reinforcement bar 16mm', unit: 'tonne', quantity: 30, item: 'ITM-003' },
    { code: '3.1', description: 'Concrete hollow block 200mm', unit: 'each', quantity: 12000, item: 'ITM-005' },
    { code: '3.2', description: 'Cement (OPC) 50kg bag', unit: 'bag', quantity: 3000, item: 'ITM-001' },
    { code: '4.1', description: 'Roofing iron 0.42mm', unit: 'sheet', quantity: 900, item: 'ITM-007' },
    { code: '5.1', description: 'Sanitary ware set', unit: 'set', quantity: 40, item: 'ITM-016' },
    { code: '5.2', description: 'Ceramic floor tile 300x300', unit: 'm2', quantity: 1500, item: 'ITM-015' },
    { code: '6.1', description: 'Aluminium window 1200x900', unit: 'each', quantity: 80, item: 'ITM-014' },
    { code: '6.2', description: 'Steel door frame (standard)', unit: 'each', quantity: 40, item: 'ITM-013' },
    { code: '7.1', description: 'Electrical switchboard 3-phase', unit: 'each', quantity: 3, item: 'ITM-017' },
    { code: '7.2', description: 'Electrical cable 2.5mm2', unit: 'roll', quantity: 60, item: 'ITM-011' },
  ]),
  ...boqFor('proj-alotau', [
    { code: '1.1', description: 'Piling and marine excavation', unit: 'lump sum', quantity: 1 },
    { code: '2.1', description: 'Ready-mix concrete 25MPa', unit: 'm3', quantity: 260, item: 'ITM-006' },
    { code: '2.2', description: 'Reinforcement bar 16mm', unit: 'tonne', quantity: 18, item: 'ITM-003' },
    { code: '3.1', description: 'Deck timber 50x100', unit: 'm', quantity: 900, item: 'ITM-009' },
    { code: '4.1', description: 'Aggregate 20mm', unit: 'm3', quantity: 120, item: 'ITM-019' },
    { code: '5.1', description: 'Cement (OPC) 50kg bag', unit: 'bag', quantity: 900, item: 'ITM-001' },
    { code: '6.1', description: 'Marine-grade paint', unit: 'drum', quantity: 40, item: 'ITM-012' },
    { code: '7.1', description: 'Electrical cable 2.5mm2', unit: 'roll', quantity: 20, item: 'ITM-011' },
    { code: '7.2', description: 'Electrical switchboard 3-phase', unit: 'each', quantity: 1, item: 'ITM-017' },
  ]),
  ...boqFor('proj-madang', [
    { code: '1.1', description: 'Trenching and pipe laying', unit: 'lump sum', quantity: 1 },
    { code: '2.1', description: 'PVC pipe 100mm', unit: 'length', quantity: 400, item: 'ITM-010' },
    { code: '2.2', description: 'Water tank 5000L poly', unit: 'each', quantity: 4, item: 'ITM-018' },
    { code: '3.1', description: 'Cement (OPC) 50kg bag', unit: 'bag', quantity: 800, item: 'ITM-001' },
    { code: '3.2', description: 'Concrete hollow block 200mm', unit: 'each', quantity: 6000, item: 'ITM-005' },
    { code: '4.1', description: 'Sand (river)', unit: 'm3', quantity: 200, item: 'ITM-020' },
    { code: '4.2', description: 'Aggregate 20mm', unit: 'm3', quantity: 150, item: 'ITM-019' },
    { code: '5.1', description: 'Pump station electrical works', unit: 'each', quantity: 2, item: 'ITM-017' },
    { code: '5.2', description: 'Electrical cable 2.5mm2', unit: 'roll', quantity: 15, item: 'ITM-011' },
  ]),
]

const contractorSupplier: Record<string, string> = {
  'org-kumul': 'org-brianbell',
  'org-hbs': 'org-hardwarehaus',
  'org-niugini': 'org-rh',
  'org-elcom': 'org-papindo',
  'org-pacific': 'org-tininga',
}

const contractorMarkup: Record<string, number> = {
  'org-kumul': 1.06,
  'org-hbs': 1.09,
  'org-niugini': 1.07,
  'org-elcom': 1.04,
  'org-pacific': 1.12,
}

function makeQuote(project: Project, orgId: string, submittedAt: string, openedAt?: string): Quote {
  const supplier = contractorSupplier[orgId]
  const markup = contractorMarkup[orgId]
  const lines: QuoteLine[] = boq
    .filter(b => b.projectId === project.id)
    .map(b => {
      const code = b.catalogItemId?.split('-').pop()
      const base = catalog.find(c => c.supplierOrgId === supplier && c.code === code)?.price ?? 100
      const unitPrice = round2(base * markup)
      return {
        boqItemId: b.id,
        unitPrice,
        quantity: b.quantity,
        total: round2(unitPrice * b.quantity),
        catalogItemId: b.catalogItemId,
      }
    })
  const materials = round2(lines.reduce((s, l) => s + l.total, 0))
  const labour = round2(materials * 0.3 + 120000)
  const overhead = round2(materials * 0.15 + 60000)
  const contingency = round2(materials * 0.07)
  return {
    id: `q-${project.id}-${orgId.replace('org-', '')}`,
    projectId: project.id,
    contractorOrgId: orgId,
    lines,
    labour,
    overhead,
    contingency,
    total: round2(materials + labour + overhead + contingency),
    submittedAt,
    sealed: !openedAt,
    openedAt,
  }
}

const boroko = projects.find(p => p.id === 'proj-boroko')!
const lae = projects.find(p => p.id === 'proj-lae')!
const goroka = projects.find(p => p.id === 'proj-goroka')!
const alotau = projects.find(p => p.id === 'proj-alotau')!

export const quotes: Quote[] = [
  makeQuote(boroko, 'org-kumul', '2026-10-10T14:22:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeQuote(boroko, 'org-hbs', '2026-10-11T10:05:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeQuote(boroko, 'org-niugini', '2026-10-12T09:30:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeQuote(boroko, 'org-elcom', '2026-10-13T11:15:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeQuote(boroko, 'org-pacific', '2026-10-14T15:40:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeQuote(lae, 'org-hbs', '2026-12-02T11:00:00+10:00'),
  makeQuote(lae, 'org-niugini', '2026-12-03T14:10:00+10:00'),
  makeQuote(lae, 'org-pacific', '2026-12-05T09:45:00+10:00'),
  makeQuote(goroka, 'org-kumul', '2026-12-04T10:20:00+10:00'),
  makeQuote(goroka, 'org-niugini', '2026-12-05T15:30:00+10:00'),
  makeQuote(alotau, 'org-kumul', '2026-09-22T10:00:00+10:00', '2026-10-01T16:05:00+10:00'),
  makeQuote(alotau, 'org-hbs', '2026-09-24T13:20:00+10:00', '2026-10-01T16:05:00+10:00'),
  makeQuote(alotau, 'org-elcom', '2026-09-26T09:05:00+10:00', '2026-10-01T16:05:00+10:00'),
  makeQuote(alotau, 'org-pacific', '2026-09-28T16:40:00+10:00', '2026-10-01T16:05:00+10:00'),
]

const quoteFor = (projectId: string, orgId: string) =>
  quotes.find(q => q.projectId === projectId && q.contractorOrgId === orgId)!

export const rules: Rule[] = [
  { id: 'r-ownership', name: 'National ownership (reserved tenders)', description: 'For tenders reserved to national companies, require the stated level of national ownership.', category: 'ownership', threshold: 100, enabled: true, configurable: true },
  { id: 'r-localcontent', name: 'Local content minimum', description: 'Minimum percentage of local content for tenders above K10 million.', category: 'ownership', threshold: 50, enabled: true, configurable: true },
  { id: 'r-registration', name: 'IPA registration validity', description: 'Contractor must hold a valid Investment Promotion Authority registration.', category: 'registration', enabled: true, configurable: false },
  { id: 'r-tax', name: 'Tax clearance current', description: 'Valid IRC tax clearance certificate required.', category: 'tax', enabled: true, configurable: false },
  { id: 'r-financial', name: 'Audited financial statements', description: 'Audited financial statements for the last 3 financial years.', category: 'financial', enabled: true, configurable: true },
  { id: 'r-debt', name: 'Serious debt flag', description: 'Reject bidders with a serious debt flag (e.g. creditor petition).', category: 'debt', enabled: true, configurable: true },
  { id: 'r-budget', name: 'Budget cap enforcement', description: 'Reject bids exceeding the project budget cap.', category: 'budget', enabled: true, configurable: true },
  { id: 'r-docs', name: 'Required documents', description: 'All required compliance documents must be attached and verified.', category: 'documents', enabled: true, configurable: true },
]

const orgById = (id: string) => organisations.find(o => o.id === id)!

export const compliance: ComplianceResult[] = [
  ...['org-kumul', 'org-hbs', 'org-niugini', 'org-elcom', 'org-pacific'].map(orgId =>
    screenBid(boroko, orgById(orgId), quoteFor(boroko.id, orgId), rules, `bid-${boroko.id}-${orgId.replace('org-', '')}`, '2026-10-15T16:10:00+10:00'),
  ),
  ...['org-kumul', 'org-hbs', 'org-elcom', 'org-pacific'].map(orgId =>
    screenBid(alotau, orgById(orgId), quoteFor(alotau.id, orgId), rules, `bid-${alotau.id}-${orgId.replace('org-', '')}`, '2026-10-01T16:10:00+10:00'),
  ),
]

const complianceFor = (bidId: string) => compliance.find(c => c.bidId === bidId)!

function makeBid(projectId: string, orgId: string, status: Bid['status'], submittedAt: string, openedAt?: string): Bid {
  const quote = quoteFor(projectId, orgId)
  return {
    id: `bid-${projectId}-${orgId.replace('org-', '')}`,
    projectId,
    contractorOrgId: orgId,
    quoteId: quote.id,
    submittedAt,
    openedAt,
    status,
  }
}

const borokoBaseBids: Bid[] = [
  makeBid(boroko.id, 'org-kumul', 'opened', '2026-10-10T14:22:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeBid(boroko.id, 'org-hbs', 'opened', '2026-10-11T10:05:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeBid(boroko.id, 'org-niugini', 'opened', '2026-10-12T09:30:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeBid(boroko.id, 'org-elcom', 'opened', '2026-10-13T11:15:00+10:00', '2026-10-15T16:05:00+10:00'),
  makeBid(boroko.id, 'org-pacific', 'opened', '2026-10-14T15:40:00+10:00', '2026-10-15T16:05:00+10:00'),
]

const alotauBaseBids: Bid[] = [
  makeBid(alotau.id, 'org-kumul', 'opened', '2026-09-22T10:00:00+10:00', '2026-10-01T16:05:00+10:00'),
  makeBid(alotau.id, 'org-hbs', 'opened', '2026-09-24T13:20:00+10:00', '2026-10-01T16:05:00+10:00'),
  makeBid(alotau.id, 'org-elcom', 'opened', '2026-09-26T09:05:00+10:00', '2026-10-01T16:05:00+10:00'),
  makeBid(alotau.id, 'org-pacific', 'opened', '2026-09-28T16:40:00+10:00', '2026-10-01T16:05:00+10:00'),
]

function applyScreening(bids: Bid[]): Bid[] {
  return bids.map(b => {
    const result = complianceFor(b.id)
    if (!result.passed) {
      const failures = result.checks.filter(c => !c.passed).map(c => c.reason).join(' ')
      return { ...b, status: 'rejected' as const, notes: `Rejected at compliance screening: ${failures}.` }
    }
    return { ...b, status: 'screened' as const }
  })
}

const borokoScreened = applyScreening(borokoBaseBids)
const alotauScreened = applyScreening(alotauBaseBids)

const borokoTech: Record<string, number> = {
  [`bid-${boroko.id}-kumul`]: 88,
  [`bid-${boroko.id}-hbs`]: 82,
  [`bid-${boroko.id}-niugini`]: 80,
  [`bid-${boroko.id}-elcom`]: 74,
  [`bid-${boroko.id}-pacific`]: 91,
}

const borokoRanked = scoreBids(borokoScreened, quotes, borokoTech, 60)
const rankById = new Map(borokoRanked.map(b => [b.id, b]))

const borokoFinal: Bid[] = borokoScreened.map(b => {
  const ranked = rankById.get(b.id)
  if (!ranked) return b
  return { ...ranked, status: 'scored' as const }
})

const winnerBid = borokoFinal.find(b => b.rank === 1)!
const winnerQuote = quotes.find(q => q.id === winnerBid.quoteId)!

borokoFinal.forEach(b => {
  if (b.id === winnerBid.id) b.status = 'awarded'
})

export const bids: Bid[] = [
  ...borokoFinal,
  ...alotauScreened,
  makeBid(lae.id, 'org-hbs', 'submitted', '2026-12-02T11:00:00+10:00'),
  makeBid(lae.id, 'org-niugini', 'submitted', '2026-12-03T14:10:00+10:00'),
  makeBid(lae.id, 'org-pacific', 'submitted', '2026-12-05T09:45:00+10:00'),
  makeBid(goroka.id, 'org-kumul', 'submitted', '2026-12-04T10:20:00+10:00'),
  makeBid(goroka.id, 'org-niugini', 'submitted', '2026-12-05T15:30:00+10:00'),
]

export const evaluations: Evaluation[] = [
  {
    projectId: boroko.id,
    techWeight: 60,
    priceWeight: 40,
    evaluatedAt: '2026-10-20T11:00:00+10:00',
    evaluatedBy: 'u-evaluator',
    bids: borokoRanked.map(b => ({
      bidId: b.id,
      techScore: b.technicalScore ?? 0,
      priceScore: b.priceScore ?? 0,
      totalScore: b.totalScore ?? 0,
      rank: b.rank ?? 0,
    })),
  },
]

export const awards: Award[] = [
  {
    projectId: boroko.id,
    bidId: winnerBid.id,
    contractorOrgId: winnerBid.contractorOrgId,
    amount: winnerQuote.total,
    awardedAt: '2026-10-28T10:00:00+10:00',
    awardedBy: 'u-evaluator',
    tenderPackRef: `TP-${boroko.code}`,
    notes: `Awarded to Kumul Construction Ltd as the highest-ranked substantially responsive bid (${winnerBid.totalScore?.toFixed(1)}/100).`,
  },
]

const auditRows: AuditEntry[] = [
  { id: 'a1', at: '2026-09-01T08:00:00+10:00', actor: 'Sarah Kila', role: 'owner', action: 'CREATE_PROJECT', entity: 'Project', entityId: boroko.id, details: `Created project ${boroko.name} (K ${boroko.budgetCap.toLocaleString()}).` },
  { id: 'a2', at: '2026-09-10T09:30:00+10:00', actor: 'John Kuri', role: 'architect', action: 'UPLOAD_BOQ', entity: 'BoQ', entityId: boroko.id, details: 'Uploaded bill of quantities (20 line items) linked to supplier catalog.' },
  { id: 'a3', at: '2026-09-15T09:00:00+10:00', actor: 'Sarah Kila', role: 'owner', action: 'PUBLISH_TENDER', entity: 'Project', entityId: boroko.id, details: 'Published tender; bidding closes 2026-10-15.' },
  { id: 'a4', at: '2026-09-20T10:00:00+10:00', actor: 'Mary Oa', role: 'supplier', action: 'UPDATE_CATALOG', entity: 'Catalog', entityId: 'org-brianbell', details: 'Updated 20 item prices; validity to 2027-03-31.' },
  ...borokoBaseBids.map((b, i): AuditEntry => {
    const org = orgById(b.contractorOrgId)
    return { id: `a5-${i}`, at: b.submittedAt, actor: org.name, role: 'contractor', action: 'SUBMIT_BID', entity: 'Bid', entityId: b.id, details: `Submitted sealed bid (K ${quoteFor(boroko.id, b.contractorOrgId).total.toLocaleString()}).` }
  }),
  { id: 'a10', at: '2026-10-15T16:00:00+10:00', actor: 'Sarah Kila', role: 'owner', action: 'CLOSE_BIDDING', entity: 'Project', entityId: boroko.id, details: 'Closed bidding; 5 bids received.' },
  { id: 'a11', at: '2026-10-15T16:05:00+10:00', actor: 'system', role: 'admin', action: 'OPEN_BIDS', entity: 'Project', entityId: boroko.id, details: 'Opened all sealed bids simultaneously.' },
  { id: 'a12', at: '2026-10-15T16:10:00+10:00', actor: 'system', role: 'admin', action: 'SCREEN_BIDS', entity: 'Project', entityId: boroko.id, details: `Compliance screening complete: ${borokoFinal.filter(b => b.status !== 'rejected').length} compliant, ${borokoFinal.filter(b => b.status === 'rejected').length} rejected (Elcom: debt flag; Pacific: 62% national ownership).` },
  { id: 'a13', at: '2026-10-20T11:00:00+10:00', actor: 'David Mota', role: 'evaluator', action: 'SCORE_BIDS', entity: 'Evaluation', entityId: boroko.id, details: 'Scored compliant bids (60% technical, 40% price).' },
  { id: 'a14', at: '2026-10-28T10:00:00+10:00', actor: 'David Mota', role: 'evaluator', action: 'AWARD', entity: 'Award', entityId: boroko.id, details: `Awarded to Kumul Construction Ltd (K ${winnerQuote.total.toLocaleString()}).` },
  { id: 'a15', at: '2026-10-28T10:30:00+10:00', actor: 'system', role: 'admin', action: 'COMPILE_PACK', entity: 'TenderPack', entityId: `TP-${boroko.code}`, details: 'Compiled tender pack PDF with index.' },
  { id: 'a16', at: '2026-09-01T09:00:00+10:00', actor: 'Department of Works', role: 'owner', action: 'PUBLISH_TENDER', entity: 'Project', entityId: alotau.id, details: 'Published Alotau Wharf Rehabilitation; bidding closed 2026-10-01.' },
  { id: 'a17', at: '2026-10-01T16:10:00+10:00', actor: 'system', role: 'admin', action: 'SCREEN_BIDS', entity: 'Project', entityId: alotau.id, details: 'Screening complete: 2 compliant, 2 rejected. Awaiting evaluation.' },
  { id: 'a18', at: '2026-11-24T09:00:00+10:00', actor: 'Department of Works', role: 'owner', action: 'PUBLISH_TENDER', entity: 'Project', entityId: lae.id, details: 'Published Lae Port Access Road Upgrade; bidding closes 2026-12-24.' },
  { id: 'a19', at: '2026-12-01T09:00:00+10:00', actor: 'National Department of Health', role: 'owner', action: 'PUBLISH_TENDER', entity: 'Project', entityId: goroka.id, details: 'Published Goroka Hospital New Wing; bidding closes 2027-01-09.' },
  { id: 'a20', at: '2026-11-01T08:00:00+10:00', actor: 'Water PNG', role: 'owner', action: 'CREATE_PROJECT', entity: 'Project', entityId: 'proj-madang', details: 'Draft created for Madang Township Water Supply Extension; BoQ prepared and awaiting publication.' },
]

export const audit: AuditEntry[] = auditRows.slice().sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())

export const notifications: Notification[] = [
  { id: 'n1', at: '2026-12-05T09:45:00+10:00', toOrgId: 'org-dow', channel: 'email', title: 'Bid received', body: `Pacific Infrastructure submitted a sealed bid for ${lae.name}.`, read: false },
  { id: 'n2', at: '2026-12-05T15:30:00+10:00', toOrgId: 'org-health', channel: 'email', title: 'Bid received', body: `Niugini Builders submitted a sealed bid for ${goroka.name}.`, read: false },
  { id: 'n3', at: '2026-12-04T10:20:00+10:00', toOrgId: 'org-health', channel: 'email', title: 'Bid received', body: `Kumul Construction submitted a sealed bid for ${goroka.name}.`, read: true },
  { id: 'n4', at: '2026-12-01T09:00:00+10:00', toOrgId: 'org-kumul', channel: 'email', title: 'New tender published', body: `${goroka.name} (K 7,200,000) is open for bids. Closes 2027-01-09.`, read: false },
  { id: 'n5', at: '2026-11-24T09:00:00+10:00', toOrgId: 'org-pacific', channel: 'sms', title: 'New tender published', body: `${lae.name} (K 4,500,000) is open for bids. Closes 2026-12-24.`, read: false },
  { id: 'n6', at: '2026-10-28T10:00:00+10:00', toOrgId: 'org-kumul', channel: 'email', title: 'Award notice', body: `You have been awarded ${boroko.name} (K ${winnerQuote.total.toLocaleString()}). Contract to follow.`, read: false },
  { id: 'n7', at: '2026-10-15T16:10:00+10:00', toOrgId: 'org-elcom', channel: 'email', title: 'Bid not compliant', body: 'Your bid for Boroko Market Redevelopment was rejected: serious debt flag and expired tax clearance.', read: true },
  { id: 'n8', at: '2026-10-15T16:10:00+10:00', toOrgId: 'org-pacific', channel: 'email', title: 'Bid not compliant', body: 'Your bid for Boroko Market Redevelopment was rejected: 62% national ownership, below the 100% required for this reserved tender.', read: true },
  { id: 'n9', at: '2026-10-15T16:05:00+10:00', toOrgId: 'org-ncdc', channel: 'email', title: 'Bids opened', body: '5 sealed bids were opened for Boroko Market Redevelopment.', read: true },
  { id: 'n10', at: '2026-10-01T16:10:00+10:00', toOrgId: 'org-dow', channel: 'email', title: 'Screening complete', body: 'Alotau Wharf Rehabilitation: 2 bids compliant, 2 rejected. Ready for evaluation.', read: false },
]
