import type {
  Organisation, User, Project, CatalogItem, BoQItem, Quote, QuoteLine,
  Bid, ComplianceResult, Evaluation, Award, AuditEntry, Notification, Rule,
} from './types'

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

export const projects: Project[] = [
  { id: 'proj-boroko', code: 'NCDC-2026-001', name: 'Boroko Market Redevelopment', description: 'Redevelopment of the Boroko open market into a modern two-storey market building with 320 vendor stalls, cold storage, waste management and a basement car park.', ownerOrgId: 'org-ncdc', architectOrgId: 'org-architect', location: 'Boroko, Port Moresby', province: 'National Capital District', budgetCap: 10000000, currency: 'PGK', status: 'awarded', createdAt: '2026-09-01T08:00:00+10:00', publishedAt: '2026-09-15T09:00:00+10:00', biddingClosesAt: '2026-10-15T16:00:00+10:00', openedAt: '2026-10-15T16:05:00+10:00', awardedAt: '2026-10-28T10:00:00+10:00', category: 'Building construction', requirements: { ownershipRule: 'national-only', localContentMin: 100, taxClearanceRequired: true, financialStatementsRequired: true, debtCheck: true, budgetCapEnforced: true, tenderValidityDays: 90, biddingPeriodDays: 30 } },
  { id: 'proj-lae', code: 'DOW-2026-014', name: 'Lae Port Access Road Upgrade', description: 'Upgrade of 4.2 km of access road to Lae Port including drainage, pavement rehabilitation and street lighting.', ownerOrgId: 'org-dow', architectOrgId: 'org-architect', location: 'Lae', province: 'Morobe', budgetCap: 4500000, currency: 'PGK', status: 'bidding', createdAt: '2026-10-01T08:00:00+10:00', publishedAt: '2026-10-20T09:00:00+10:00', biddingClosesAt: '2026-11-30T16:00:00+10:00', category: 'Roads & drainage', requirements: { ownershipRule: 'local-content-50', localContentMin: 50, taxClearanceRequired: true, financialStatementsRequired: true, debtCheck: true, budgetCapEnforced: true, tenderValidityDays: 90, biddingPeriodDays: 40 } },
  { id: 'proj-goroka', code: 'NDOH-2026-022', name: 'Goroka Hospital New Wing', description: 'Construction of a new 60-bed inpatient wing with operating theatre, maternity and paediatric wards.', ownerOrgId: 'org-health', architectOrgId: 'org-architect', location: 'Goroka', province: 'Eastern Highlands', budgetCap: 7200000, currency: 'PGK', status: 'published', createdAt: '2026-10-10T08:00:00+10:00', publishedAt: '2026-11-05T09:00:00+10:00', biddingClosesAt: '2026-12-10T16:00:00+10:00', category: 'Health facilities', requirements: { ownershipRule: 'national-only', localContentMin: 100, taxClearanceRequired: true, financialStatementsRequired: true, debtCheck: true, budgetCapEnforced: true, tenderValidityDays: 90, biddingPeriodDays: 35 } },
  { id: 'proj-madang', code: 'WPNGL-2026-003', name: 'Madang Township Water Supply Extension', description: 'Extension of reticulated water supply to new settlements in Madang, including 8 km of pipe, 2 pump stations and 4 reservoirs.', ownerOrgId: 'org-waterpng', location: 'Madang', province: 'Madang', budgetCap: 3800000, currency: 'PGK', status: 'draft', createdAt: '2026-11-01T08:00:00+10:00', category: 'Water & sanitation', requirements: { ownershipRule: 'national-only', localContentMin: 100, taxClearanceRequired: true, financialStatementsRequired: true, debtCheck: true, budgetCapEnforced: true, tenderValidityDays: 90, biddingPeriodDays: 30 } },
  { id: 'proj-alotau', code: 'DOW-2026-031', name: 'Alotau Wharf Rehabilitation', description: 'Rehabilitation of Alotau wharf including piling, deck replacement and fendering.', ownerOrgId: 'org-dow', location: 'Alotau', province: 'Milne Bay', budgetCap: 2900000, currency: 'PGK', status: 'screened', createdAt: '2026-08-15T08:00:00+10:00', publishedAt: '2026-09-01T09:00:00+10:00', biddingClosesAt: '2026-10-01T16:00:00+10:00', openedAt: '2026-10-01T16:05:00+10:00', category: 'Marine works', requirements: { ownershipRule: 'national-only', localContentMin: 100, taxClearanceRequired: true, financialStatementsRequired: true, debtCheck: true, budgetCapEnforced: true, tenderValidityDays: 90, biddingPeriodDays: 30 } },
]

const items = [
  ['ITM-001','Cement (OPC) 50kg bag','Cement','bag',48.50],
  ['ITM-002','Reinforcement bar 12mm (per tonne)','Steel','tonne',4850.00],
  ['ITM-003','Reinforcement bar 16mm (per tonne)','Steel','tonne',4920.00],
  ['ITM-004','Concrete hollow block 150mm','Masonry','each',6.80],
  ['ITM-005','Concrete hollow block 200mm','Masonry','each',9.50],
  ['ITM-006','Ready-mix concrete 25MPa (per m3)','Concrete','m3',385.00],
  ['ITM-007','Roofing iron 0.42mm (per sheet 3m)','Roofing','sheet',62.00],
  ['ITM-008','Plywood 12mm (per sheet)','Timber','sheet',95.00],
  ['ITM-009','Timber 50x100 (per m)','Timber','m',8.50],
  ['ITM-010','PVC pipe 100mm (per 6m length)','Plumbing','length',78.00],
  ['ITM-011','Electrical cable 2.5mm2 (per 100m)','Electrical','roll',320.00],
  ['ITM-012','Paint (exterior) 20L','Paint','drum',285.00],
  ['ITM-013','Steel door frame (standard)','Doors','each',340.00],
  ['ITM-014','Aluminium window 1200x900','Windows','each',480.00],
  ['ITM-015','Ceramic floor tile 300x300','Tiles','m2',42.00],
  ['ITM-016','Sanitary ware set (toilet + basin)','Plumbing','set',1250.00],
  ['ITM-017','Electrical switchboard 3-phase','Electrical','each',2850.00],
  ['ITM-018','Water tank 5000L poly','Plumbing','each',3200.00],
  ['ITM-019','Aggregate 20mm (per m3)','Concrete','m3',165.00],
  ['ITM-020','Sand (river) (per m3)','Concrete','m3',145.00],
] as const

export const catalog: CatalogItem[] = []
const suppliers = ['org-brianbell','org-hardwarehaus','org-rh','org-papindo','org-tininga']
suppliers.forEach((s, si) => {
  items.forEach(([code, name, cat, unit, price], i) => {
    const p = Math.round(price * (0.97 + si * 0.012 + (i % 3) * 0.005) * 100) / 100
    catalog.push({
      id: `cat-${s}-${code}`,
      supplierOrgId: s,
      code: code as string,
      name: name as string,
      category: cat as string,
      unit: unit as string,
      price: p,
      currency: 'PGK',
      validityFrom: '2026-09-01',
      validityTo: '2027-03-31',
      approved: true,
    })
  })
})

export const boq: BoQItem[] = [
  { id: 'boq-1', projectId: 'proj-boroko', code: '1.1', description: 'Site clearing and earthworks', unit: 'lump sum', quantity: 1 },
  { id: 'boq-2', projectId: 'proj-boroko', code: '2.1', description: 'Ready-mix concrete 25MPa', unit: 'm3', quantity: 420, catalogItemId: 'cat-org-brianbell-ITM-006' },
  { id: 'boq-3', projectId: 'proj-boroko', code: '2.2', description: 'Reinforcement bar 12mm', unit: 'tonne', quantity: 38, catalogItemId: 'cat-org-brianbell-ITM-002' },
  { id: 'boq-4', projectId: 'proj-boroko', code: '2.3', description: 'Reinforcement bar 16mm', unit: 'tonne', quantity: 24, catalogItemId: 'cat-org-brianbell-ITM-003' },
  { id: 'boq-5', projectId: 'proj-boroko', code: '3.1', description: 'Concrete hollow block 200mm', unit: 'each', quantity: 18500, catalogItemId: 'cat-org-brianbell-ITM-005' },
  { id: 'boq-6', projectId: 'proj-boroko', code: '3.2', description: 'Cement (OPC) 50kg bag', unit: 'bag', quantity: 2600, catalogItemId: 'cat-org-brianbell-ITM-001' },
  { id: 'boq-7', projectId: 'proj-boroko', code: '4.1', description: 'Roofing iron 0.42mm', unit: 'sheet', quantity: 1450, catalogItemId: 'cat-org-brianbell-ITM-007' },
  { id: 'boq-8', projectId: 'proj-boroko', code: '4.2', description: 'Plywood 12mm', unit: 'sheet', quantity: 320, catalogItemId: 'cat-org-brianbell-ITM-008' },
  { id: 'boq-9', projectId: 'proj-boroko', code: '5.1', description: 'Electrical cable 2.5mm2', unit: 'roll', quantity: 48, catalogItemId: 'cat-org-brianbell-ITM-011' },
  { id: 'boq-10', projectId: 'proj-boroko', code: '5.2', description: 'Electrical switchboard 3-phase', unit: 'each', quantity: 4, catalogItemId: 'cat-org-brianbell-ITM-017' },
  { id: 'boq-11', projectId: 'proj-boroko', code: '6.1', description: 'PVC pipe 100mm', unit: 'length', quantity: 95, catalogItemId: 'cat-org-brianbell-ITM-010' },
  { id: 'boq-12', projectId: 'proj-boroko', code: '6.2', description: 'Sanitary ware set', unit: 'set', quantity: 12, catalogItemId: 'cat-org-brianbell-ITM-016' },
  { id: 'boq-13', projectId: 'proj-boroko', code: '6.3', description: 'Water tank 5000L poly', unit: 'each', quantity: 2, catalogItemId: 'cat-org-brianbell-ITM-018' },
  { id: 'boq-14', projectId: 'proj-boroko', code: '7.1', description: 'Ceramic floor tile 300x300', unit: 'm2', quantity: 1800, catalogItemId: 'cat-org-brianbell-ITM-015' },
  { id: 'boq-15', projectId: 'proj-boroko', code: '7.2', description: 'Paint (exterior) 20L', unit: 'drum', quantity: 85, catalogItemId: 'cat-org-brianbell-ITM-012' },
  { id: 'boq-16', projectId: 'proj-boroko', code: '8.1', description: 'Steel door frame (standard)', unit: 'each', quantity: 28, catalogItemId: 'cat-org-brianbell-ITM-013' },
  { id: 'boq-17', projectId: 'proj-boroko', code: '8.2', description: 'Aluminium window 1200x900', unit: 'each', quantity: 64, catalogItemId: 'cat-org-brianbell-ITM-014' },
  { id: 'boq-18', projectId: 'proj-boroko', code: '9.1', description: 'Aggregate 20mm', unit: 'm3', quantity: 260, catalogItemId: 'cat-org-brianbell-ITM-019' },
  { id: 'boq-19', projectId: 'proj-boroko', code: '9.2', description: 'Sand (river)', unit: 'm3', quantity: 320, catalogItemId: 'cat-org-brianbell-ITM-020' },
  { id: 'boq-20', projectId: 'proj-boroko', code: '10.1', description: 'Timber 50x100', unit: 'm', quantity: 1200, catalogItemId: 'cat-org-brianbell-ITM-009' },
]

// Quotes for Boroko project
function makeQuote(id: string, orgId: string, markup: number, labour: number, overhead: number, contingency: number): Quote {
  const lines: QuoteLine[] = boq.filter(b => b.projectId === 'proj-boroko').map(b => {
    const ci = catalog.find(c => c.id === b.catalogItemId)
    const base = ci ? ci.price : 100
    const unitPrice = Math.round(base * markup * 100) / 100
    return { boqItemId: b.id, unitPrice, quantity: b.quantity, total: Math.round(unitPrice * b.quantity * 100) / 100, catalogItemId: b.catalogItemId }
  })
  const materials = lines.reduce((s, l) => s + l.total, 0)
  const total = Math.round((materials + labour + overhead + contingency) * 100) / 100
  return { id, projectId: 'proj-boroko', contractorOrgId: orgId, lines, labour, overhead, contingency, total, submittedAt: '2026-10-10T14:22:00+10:00', sealed: true, openedAt: '2026-10-15T16:05:00+10:00' }
}

export const quotes: Quote[] = [
  makeQuote('q-kumul', 'org-kumul', 1.06, 620000, 380000, 250000),
  makeQuote('q-hbs', 'org-hbs', 1.09, 590000, 410000, 280000),
  makeQuote('q-niugini', 'org-niugini', 1.07, 610000, 395000, 260000),
  makeQuote('q-elcom', 'org-elcom', 1.04, 580000, 360000, 220000),
  makeQuote('q-pacific', 'org-pacific', 1.12, 720000, 460000, 310000),
]

export const bids: Bid[] = [
  { id: 'bid-kumul', projectId: 'proj-boroko', contractorOrgId: 'org-kumul', quoteId: 'q-kumul', submittedAt: '2026-10-10T14:22:00+10:00', openedAt: '2026-10-15T16:05:00+10:00', status: 'awarded', technicalScore: 88, priceScore: 92, totalScore: 89.6, rank: 1 },
  { id: 'bid-hbs', projectId: 'proj-boroko', contractorOrgId: 'org-hbs', quoteId: 'q-hbs', submittedAt: '2026-10-11T10:05:00+10:00', openedAt: '2026-10-15T16:05:00+10:00', status: 'scored', technicalScore: 82, priceScore: 86, totalScore: 83.6, rank: 3 },
  { id: 'bid-niugini', projectId: 'proj-boroko', contractorOrgId: 'org-niugini', quoteId: 'q-niugini', submittedAt: '2026-10-12T09:30:00+10:00', openedAt: '2026-10-15T16:05:00+10:00', status: 'scored', technicalScore: 80, priceScore: 89, totalScore: 83.6, rank: 3 },
  { id: 'bid-elcom', projectId: 'proj-boroko', contractorOrgId: 'org-elcom', quoteId: 'q-elcom', submittedAt: '2026-10-13T11:15:00+10:00', openedAt: '2026-10-15T16:05:00+10:00', status: 'rejected', technicalScore: 74, priceScore: 95, totalScore: 82.4, rank: 5, notes: 'Rejected at compliance screening: serious debt flag.' },
  { id: 'bid-pacific', projectId: 'proj-boroko', contractorOrgId: 'org-pacific', quoteId: 'q-pacific', submittedAt: '2026-10-14T15:40:00+10:00', openedAt: '2026-10-15T16:05:00+10:00', status: 'scored', technicalScore: 91, priceScore: 78, totalScore: 85.8, rank: 2 },
]

export const compliance: ComplianceResult[] = [
  { bidId: 'bid-kumul', passed: true, screenedAt: '2026-10-15T16:10:00+10:00', screenedBy: 'system', checks: [
    { rule: 'ownership', label: 'National ownership (100% national)', passed: true, reason: 'Organisation is 100% nationally owned.', weight: 1 },
    { rule: 'registration', label: 'IPA registration valid', passed: true, reason: 'Registration IPA-2-11111 current.', weight: 1 },
    { rule: 'tax', label: 'Tax clearance current', passed: true, reason: 'Tax clearance valid to 2027-06-30.', weight: 1 },
    { rule: 'financial', label: 'Audited financial statements (3 yrs)', passed: true, reason: 'Statements for 2023-2025 lodged.', weight: 1 },
    { rule: 'debt', label: 'No serious debt flag', passed: true, reason: 'No debt flag on record.', weight: 1 },
    { rule: 'budget', label: 'Bid within budget cap (K 10,000,000)', passed: true, reason: 'Total bid within cap.', weight: 1 },
    { rule: 'documents', label: 'All required documents attached', passed: true, reason: 'Compliance pack complete.', weight: 1 },
  ]},
  { bidId: 'bid-hbs', passed: true, screenedAt: '2026-10-15T16:10:00+10:00', screenedBy: 'system', checks: [
    { rule: 'ownership', label: 'National ownership (100% national)', passed: true, reason: 'Organisation is 100% nationally owned.', weight: 1 },
    { rule: 'registration', label: 'IPA registration valid', passed: true, reason: 'Registration IPA-2-22222 current.', weight: 1 },
    { rule: 'tax', label: 'Tax clearance current', passed: true, reason: 'Tax clearance valid to 2027-06-30.', weight: 1 },
    { rule: 'financial', label: 'Audited financial statements (3 yrs)', passed: true, reason: 'Statements lodged.', weight: 1 },
    { rule: 'debt', label: 'No serious debt flag', passed: true, reason: 'No debt flag on record.', weight: 1 },
    { rule: 'budget', label: 'Bid within budget cap (K 10,000,000)', passed: true, reason: 'Total bid within cap.', weight: 1 },
    { rule: 'documents', label: 'All required documents attached', passed: true, reason: 'Compliance pack complete.', weight: 1 },
  ]},
  { bidId: 'bid-niugini', passed: true, screenedAt: '2026-10-15T16:10:00+10:00', screenedBy: 'system', checks: [
    { rule: 'ownership', label: 'National ownership (100% national)', passed: true, reason: 'Organisation is 100% nationally owned.', weight: 1 },
    { rule: 'registration', label: 'IPA registration valid', passed: true, reason: 'Registration IPA-2-33333 current.', weight: 1 },
    { rule: 'tax', label: 'Tax clearance current', passed: true, reason: 'Tax clearance valid to 2027-06-30.', weight: 1 },
    { rule: 'financial', label: 'Audited financial statements (3 yrs)', passed: true, reason: 'Statements lodged.', weight: 1 },
    { rule: 'debt', label: 'No serious debt flag', passed: true, reason: 'No debt flag on record.', weight: 1 },
    { rule: 'budget', label: 'Bid within budget cap (K 10,000,000)', passed: true, reason: 'Total bid within cap.', weight: 1 },
    { rule: 'documents', label: 'All required documents attached', passed: true, reason: 'Compliance pack complete.', weight: 1 },
  ]},
  { bidId: 'bid-elcom', passed: false, screenedAt: '2026-10-15T16:10:00+10:00', screenedBy: 'system', checks: [
    { rule: 'ownership', label: 'National ownership (100% national)', passed: true, reason: 'Organisation is 100% nationally owned.', weight: 1 },
    { rule: 'registration', label: 'IPA registration valid', passed: true, reason: 'Registration IPA-2-44444 current.', weight: 1 },
    { rule: 'tax', label: 'Tax clearance current', passed: false, reason: 'Tax clearance expired 2026-09-30.', weight: 1 },
    { rule: 'financial', label: 'Audited financial statements (3 yrs)', passed: false, reason: 'Financial statements not lodged.', weight: 1 },
    { rule: 'debt', label: 'No serious debt flag', passed: false, reason: 'SERIOUS DEBT FLAG: outstanding K 2.4M with BSP; creditor petition filed 2026-03-12.', weight: 1 },
    { rule: 'budget', label: 'Bid within budget cap (K 10,000,000)', passed: true, reason: 'Total bid within cap.', weight: 1 },
    { rule: 'documents', label: 'All required documents attached', passed: false, reason: 'Financial statements and updated tax clearance missing.', weight: 1 },
  ]},
  { bidId: 'bid-pacific', passed: true, screenedAt: '2026-10-15T16:10:00+10:00', screenedBy: 'system', checks: [
    { rule: 'ownership', label: 'National ownership (100% national)', passed: false, reason: 'Organisation is 62% nationally owned (below 100% required for reserved tender).', weight: 1 },
    { rule: 'registration', label: 'IPA registration valid', passed: true, reason: 'Registration IPA-2-55555 current.', weight: 1 },
    { rule: 'tax', label: 'Tax clearance current', passed: true, reason: 'Tax clearance valid to 2027-06-30.', weight: 1 },
    { rule: 'financial', label: 'Audited financial statements (3 yrs)', passed: true, reason: 'Statements lodged.', weight: 1 },
    { rule: 'debt', label: 'No serious debt flag', passed: true, reason: 'No debt flag on record.', weight: 1 },
    { rule: 'budget', label: 'Bid within budget cap (K 10,000,000)', passed: true, reason: 'Total bid within cap.', weight: 1 },
    { rule: 'documents', label: 'All required documents attached', passed: true, reason: 'Compliance pack complete.', weight: 1 },
  ]},
]

export const evaluation: Evaluation = {
  projectId: 'proj-boroko',
  techWeight: 60,
  priceWeight: 40,
  evaluatedAt: '2026-10-20T11:00:00+10:00',
  evaluatedBy: 'u-evaluator',
  bids: [
    { bidId: 'bid-kumul', techScore: 88, priceScore: 92, totalScore: 89.6, rank: 1 },
    { bidId: 'bid-pacific', techScore: 91, priceScore: 78, totalScore: 85.8, rank: 2 },
    { bidId: 'bid-hbs', techScore: 82, priceScore: 86, totalScore: 83.6, rank: 3 },
    { bidId: 'bid-niugini', techScore: 80, priceScore: 89, totalScore: 83.6, rank: 4 },
  ],
}

export const awards: Award[] = [
  { projectId: 'proj-boroko', bidId: 'bid-kumul', contractorOrgId: 'org-kumul', amount: quotes.find(q=>q.id==='q-kumul')!.total, awardedAt: '2026-10-28T10:00:00+10:00', awardedBy: 'u-evaluator', tenderPackRef: 'TP-NCDC-2026-001', notes: 'Awarded to Kumul Construction Ltd as lowest evaluated substantially responsive bid (89.6/100). Subject to contract.' },
]

export const rules: Rule[] = [
  { id: 'r-ownership', name: 'National ownership (reserved tenders)', description: 'For tenders up to K10 million reserved to national companies/citizens, require 100% national ownership.', category: 'ownership', threshold: 100, enabled: true, configurable: true },
  { id: 'r-localcontent', name: 'Local content minimum', description: 'Minimum percentage of local content for tenders above K10 million.', category: 'ownership', threshold: 50, enabled: true, configurable: true },
  { id: 'r-registration', name: 'IPA registration validity', description: 'Contractor must hold a valid Investment Promotion Authority registration.', category: 'registration', enabled: true, configurable: false },
  { id: 'r-tax', name: 'Tax clearance current', description: 'Valid IRC tax clearance certificate required.', category: 'tax', enabled: true, configurable: false },
  { id: 'r-financial', name: 'Audited financial statements', description: 'Audited financial statements for the last 3 financial years.', category: 'financial', enabled: true, configurable: true },
  { id: 'r-debt', name: 'Serious debt flag', description: 'Reject bidders with a serious debt flag (e.g. BSP creditor petition).', category: 'debt', enabled: true, configurable: true },
  { id: 'r-budget', name: 'Budget cap enforcement', description: 'Reject bids exceeding the project budget cap.', category: 'budget', enabled: true, configurable: true },
  { id: 'r-docs', name: 'Required documents', description: 'All required compliance documents must be attached.', category: 'documents', enabled: true, configurable: true },
  { id: 'r-validity', name: 'Tender validity period', description: 'Bids must remain valid for the stated period (default 90 days).', category: 'documents', threshold: 90, enabled: true, configurable: true },
]

export const audit: AuditEntry[] = [
  { id: 'a1', at: '2026-09-01T08:00:00+10:00', actor: 'Sarah Kila', role: 'owner', action: 'CREATE_PROJECT', entity: 'Project', entityId: 'proj-boroko', details: 'Created project Boroko Market Redevelopment (K 10,000,000).' },
  { id: 'a2', at: '2026-09-10T09:30:00+10:00', actor: 'John Kuri', role: 'architect', action: 'UPLOAD_BOQ', entity: 'BoQ', entityId: 'proj-boroko', details: 'Uploaded bill of quantities (20 line items) linked to supplier catalog.' },
  { id: 'a3', at: '2026-09-15T09:00:00+10:00', actor: 'Sarah Kila', role: 'owner', action: 'PUBLISH_TENDER', entity: 'Project', entityId: 'proj-boroko', details: 'Published tender; bidding closes 2026-10-15.' },
  { id: 'a4', at: '2026-09-20T10:00:00+10:00', actor: 'Mary Oa', role: 'supplier', action: 'UPDATE_CATALOG', entity: 'Catalog', entityId: 'org-brianbell', details: 'Updated 20 item prices; validity to 2027-03-31.' },
  { id: 'a5', at: '2026-10-10T14:22:00+10:00', actor: 'Peter Tau', role: 'contractor', action: 'SUBMIT_BID', entity: 'Bid', entityId: 'bid-kumul', details: 'Submitted sealed bid (Kumul Construction Ltd).' },
  { id: 'a6', at: '2026-10-11T10:05:00+10:00', actor: 'HBS Construction', role: 'contractor', action: 'SUBMIT_BID', entity: 'Bid', entityId: 'bid-hbs', details: 'Submitted sealed bid.' },
  { id: 'a7', at: '2026-10-12T09:30:00+10:00', actor: 'Niugini Builders', role: 'contractor', action: 'SUBMIT_BID', entity: 'Bid', entityId: 'bid-niugini', details: 'Submitted sealed bid.' },
  { id: 'a8', at: '2026-10-13T11:15:00+10:00', actor: 'Elcom Construction', role: 'contractor', action: 'SUBMIT_BID', entity: 'Bid', entityId: 'bid-elcom', details: 'Submitted sealed bid.' },
  { id: 'a9', at: '2026-10-14T15:40:00+10:00', actor: 'Pacific Infrastructure', role: 'contractor', action: 'SUBMIT_BID', entity: 'Bid', entityId: 'bid-pacific', details: 'Submitted sealed bid.' },
  { id: 'a10', at: '2026-10-15T16:00:00+10:00', actor: 'Sarah Kila', role: 'owner', action: 'CLOSE_BIDDING', entity: 'Project', entityId: 'proj-boroko', details: 'Closed bidding; 5 bids received.' },
  { id: 'a11', at: '2026-10-15T16:05:00+10:00', actor: 'system', role: 'admin', action: 'OPEN_BIDS', entity: 'Project', entityId: 'proj-boroko', details: 'Opened all sealed bids simultaneously.' },
  { id: 'a12', at: '2026-10-15T16:10:00+10:00', actor: 'system', role: 'admin', action: 'SCREEN_BIDS', entity: 'Project', entityId: 'proj-boroko', details: 'Compliance screening complete: 4 compliant, 1 rejected (Elcom - serious debt flag).' },
  { id: 'a13', at: '2026-10-20T11:00:00+10:00', actor: 'David Mota', role: 'evaluator', action: 'SCORE_BIDS', entity: 'Evaluation', entityId: 'proj-boroko', details: 'Scored compliant bids (60% technical, 40% price).' },
  { id: 'a14', at: '2026-10-28T10:00:00+10:00', actor: 'David Mota', role: 'evaluator', action: 'AWARD', entity: 'Award', entityId: 'proj-boroko', details: 'Awarded to Kumul Construction Ltd (K 9,482,XXX).' },
  { id: 'a15', at: '2026-10-28T10:30:00+10:00', actor: 'system', role: 'admin', action: 'COMPILE_PACK', entity: 'TenderPack', entityId: 'TP-NCDC-2026-001', details: 'Compiled tender pack PDF with index.' },
]

export const notifications: Notification[] = [
  { id: 'n1', at: '2026-09-15T09:00:00+10:00', toOrgId: 'org-kumul', channel: 'email', title: 'New tender published', body: 'Boroko Market Redevelopment (K 10,000,000) is open for bids. Closes 2026-10-15.', read: true },
  { id: 'n2', at: '2026-09-15T09:00:00+10:00', toOrgId: 'org-hbs', channel: 'email', title: 'New tender published', body: 'Boroko Market Redevelopment (K 10,000,000) is open for bids. Closes 2026-10-15.', read: true },
  { id: 'n3', at: '2026-10-13T08:00:00+10:00', toOrgId: 'org-elcom', channel: 'sms', title: 'Bidding closes in 2 days', body: 'Boroko Market Redevelopment bidding closes 2026-10-15 16:00. Submit your bid now.', read: true },
  { id: 'n4', at: '2026-10-15T16:05:00+10:00', toOrgId: 'org-ncdc', channel: 'email', title: 'Bids opened', body: '5 bids opened for Boroko Market Redevelopment.', read: true },
  { id: 'n5', at: '2026-10-15T16:10:00+10:00', toOrgId: 'org-elcom', channel: 'email', title: 'Bid not compliant', body: 'Your bid was not compliant: serious debt flag, expired tax clearance.', read: false },
  { id: 'n6', at: '2026-10-28T10:00:00+10:00', toOrgId: 'org-kumul', channel: 'email', title: 'Award notice', body: 'You have been awarded Boroko Market Redevelopment (K 9,482,XXX). Contract to follow.', read: false },
  { id: 'n7', at: '2026-10-20T09:00:00+10:00', toOrgId: 'org-kumul', channel: 'sms', title: 'Goroka Hospital New Wing open', body: 'New tender Goroka Hospital New Wing (K 7,200,000) open for bids.', read: false },
]
