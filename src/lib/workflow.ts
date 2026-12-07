import type {
  Award, Bid, ComplianceCheck, ComplianceResult, Evaluation, Organisation,
  Project, Quote, Rule, User,
} from './types'

export function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}

export const nowISO = () => new Date().toISOString()

export function addDays(days: number, from = new Date()) {
  const d = new Date(from)
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

export function round2(n: number) { return Math.round(n * 100) / 100 }
export function round1(n: number) { return Math.round(n * 10) / 10 }

export function ruleOn(rules: Rule[], id: string) {
  return rules.find(r => r.id === id)?.enabled ?? true
}

export function tenderPackRef(project: Project) {
  return `TP-${project.code}`
}

/** Runs the configurable compliance rules for one bid. */
export function screenBid(
  project: Project,
  org: Organisation,
  quote: Quote,
  rules: Rule[],
  bidId: string,
  at = nowISO(),
): ComplianceResult {
  const req = project.requirements
  const checks: ComplianceCheck[] = []
  const add = (rule: string, label: string, passed: boolean, reason: string, ruleId?: string) => {
    if (ruleId && !ruleOn(rules, ruleId)) return
    checks.push({ rule, label, passed, reason, weight: 1 })
  }

  const ownershipNeed =
    req.ownershipRule === 'national-only' ? 100
      : req.ownershipRule === 'local-content-50' ? Math.max(50, req.localContentMin)
        : 0
  if (ownershipNeed > 0) {
    const ok = org.localContentPercent >= ownershipNeed
    add('ownership', `National ownership (${ownershipNeed}% required)`, ok,
      ok ? `Organisation is ${org.localContentPercent}% nationally owned.`
        : `Organisation is ${org.localContentPercent}% nationally owned, below the ${ownershipNeed}% required for this tender.`)
  }

  add('registration', 'IPA registration valid', Boolean(org.registrationNo),
    org.registrationNo ? `Registration ${org.registrationNo} is current.` : 'No IPA registration on record.', 'r-registration')

  if (req.taxClearanceRequired) {
    const valid = org.taxClearance && new Date(org.taxClearanceExpiry).getTime() >= new Date(at).getTime()
    add('tax', 'Tax clearance current', valid,
      valid ? `Tax clearance valid to ${org.taxClearanceExpiry}.`
        : org.taxClearance ? `Tax clearance expired ${org.taxClearanceExpiry}.` : 'No tax clearance certificate on record.', 'r-tax')
  }

  if (req.financialStatementsRequired) {
    add('financial', 'Audited financial statements (3 yrs)', org.financialStatements,
      org.financialStatements ? 'Audited statements for the last 3 years lodged.' : 'Audited financial statements not lodged.', 'r-financial')
  }

  if (req.debtCheck) {
    add('debt', 'No serious debt flag', !org.debtFlag,
      org.debtFlag ? `SERIOUS DEBT FLAG: ${org.debtNote ?? 'flag recorded by the screening authority.'}` : 'No debt flag on record.', 'r-debt')
  }

  if (req.budgetCapEnforced) {
    const within = quote.total <= project.budgetCap
    add('budget', `Bid within budget cap (${project.currency} ${project.budgetCap.toLocaleString()})`, within,
      within ? 'Bid total is within the approved budget cap.' : 'Bid total exceeds the approved budget cap.', 'r-budget')
  }

  add('documents', 'All required documents attached', org.verified,
    org.verified ? 'Compliance pack complete and verified.' : 'Compliance pack incomplete or organisation not verified.', 'r-docs')

  return {
    bidId,
    passed: checks.every(c => c.passed),
    checks,
    screenedAt: at,
    screenedBy: 'system',
  }
}

/** Weighted scoring: price score is relative to the lowest compliant bid. */
export function scoreBids(
  bids: Bid[],
  quotes: Quote[],
  techScores: Record<string, number>,
  techWeight = 60,
) {
  const compliant = bids.filter(b => b.status !== 'rejected')
  const priced = compliant.map(b => ({
    bid: b,
    total: quotes.find(q => q.id === b.quoteId)?.total ?? Number.POSITIVE_INFINITY,
  }))
  const lowest = Math.min(...priced.map(p => p.total))
  const scored = priced.map(({ bid, total }) => {
    const tech = Math.max(0, Math.min(100, techScores[bid.id] ?? bid.technicalScore ?? 70))
    const price = round1(lowest > 0 && Number.isFinite(total) ? (lowest / total) * 100 : 0)
    const totalScore = round1((tech * techWeight + price * (100 - techWeight)) / 100)
    return { ...bid, technicalScore: tech, priceScore: price, totalScore }
  })
  scored.sort((a, b) => (b.totalScore ?? 0) - (a.totalScore ?? 0) || (b.priceScore ?? 0) - (a.priceScore ?? 0))
  return scored.map((b, i) => ({ ...b, rank: i + 1 }))
}

export function buildEvaluation(
  project: Project,
  ranked: Bid[],
  techWeight: number,
  evaluatedBy: User,
  at = nowISO(),
): Evaluation {
  return {
    projectId: project.id,
    techWeight,
    priceWeight: 100 - techWeight,
    evaluatedAt: at,
    evaluatedBy: evaluatedBy.id,
    bids: ranked.map(b => ({
      bidId: b.id,
      techScore: b.technicalScore ?? 0,
      priceScore: b.priceScore ?? 0,
      totalScore: b.totalScore ?? 0,
      rank: b.rank ?? 0,
    })),
  }
}

export function buildAward(project: Project, bid: Bid, quote: Quote, user: User, at = nowISO()): Award {
  return {
    projectId: project.id,
    bidId: bid.id,
    contractorOrgId: bid.contractorOrgId,
    amount: quote.total,
    awardedAt: at,
    awardedBy: user.id,
    tenderPackRef: tenderPackRef(project),
    notes: `Awarded to the highest-ranked substantially responsive bid (${(bid.totalScore ?? 0).toFixed(1)}/100).`,
  }
}

export function activeStage(project: Project) {
  return project.status
}

/** Best ranked bid for a project, if scoring has happened. */
export function recommendedBid(bids: Bid[], projectId: string) {
  return bids
    .filter(b => b.projectId === projectId && b.status !== 'rejected' && typeof b.rank === 'number')
    .sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99))[0]
}
