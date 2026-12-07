import type { AuditEntry, Award, Bid, ComplianceResult, Evaluation, Organisation, Project, Quote } from './types'
import { money, fmtDateTime } from './format'

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function buildTenderPack(input: {
  project: Project
  award: Award
  bids: Bid[]
  quotes: Quote[]
  compliance: ComplianceResult[]
  evaluation?: Evaluation
  organisations: Organisation[]
  audit: AuditEntry[]
}) {
  const { project, award, bids, quotes, compliance, evaluation, organisations, audit } = input
  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id
  const quoteFor = (id: string) => quotes.find(q => q.id === id)
  const winner = bids.find(b => b.id === award.bidId)
  const winnerQuote = winner ? quoteFor(winner.quoteId) : undefined
  const projectBids = bids.filter(b => b.projectId === project.id)

  const rows = projectBids.map(b => {
    const c = compliance.find(x => x.bidId === b.id)
    const q = quoteFor(b.quoteId)
    return `<tr>
      <td>${esc(orgName(b.contractorOrgId))}</td>
      <td>${b.openedAt ? money(q?.total ?? 0) : 'Sealed'}</td>
      <td>${c ? (c.passed ? 'Compliant' : 'Rejected') : '—'}</td>
      <td>${b.technicalScore ?? '—'}</td>
      <td>${b.priceScore ?? '—'}</td>
      <td>${b.totalScore?.toFixed(1) ?? '—'}</td>
      <td>${b.rank ?? '—'}</td>
    </tr>`
  }).join('')

  const evaluationRows = evaluation?.bids.map(e => {
    const b = bids.find(x => x.id === e.bidId)
    return `<tr><td>${e.rank}</td><td>${esc(orgName(b?.contractorOrgId ?? ''))}</td><td>${e.techScore}</td><td>${e.priceScore}</td><td>${e.totalScore.toFixed(1)}</td></tr>`
  }).join('') ?? ''

  const auditRows = audit
    .filter(a => a.entityId === project.id || a.entityId === `TP-${project.code}` || a.entityId === award.bidId)
    .slice(0, 25)
    .map(a => `<tr><td>${fmtDateTime(a.at)}</td><td>${esc(a.actor)}</td><td>${esc(a.action)}</td><td>${esc(a.details)}</td></tr>`)
    .join('')

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${esc(award.tenderPackRef)} — ${esc(project.name)}</title>
<style>
  body { font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 32px; line-height: 1.5; }
  h1 { font-size: 22px; margin: 0 0 4px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: .08em; color: #64748b; margin: 28px 0 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
  th { background: #f8fafc; color: #475569; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 24px; font-size: 13px; }
  .grid div { display: flex; justify-content: space-between; border-bottom: 1px dotted #e2e8f0; padding: 3px 0; }
  .muted { color: #64748b; font-size: 12px; }
  .award { border: 1px solid #a7f3d0; background: #ecfdf5; padding: 14px; border-radius: 6px; margin-top: 12px; }
  .award strong { font-size: 18px; }
  @media print { body { margin: 12mm; } }
</style></head><body>
<h1>${esc(project.name)}</h1>
<div class="muted">Tender pack ${esc(award.tenderPackRef)} · ${esc(project.code)} · compiled ${fmtDateTime(new Date().toISOString())}</div>

<div class="award">
  <div class="muted">Awarded to</div>
  <strong>${esc(orgName(award.contractorOrgId))}</strong>
  <div>${money(award.amount)} · awarded ${fmtDateTime(award.awardedAt)}</div>
  <div class="muted">${esc(award.notes ?? '')}</div>
</div>

<h2>Project</h2>
<div class="grid">
  <div><span>Owner</span><span>${esc(orgName(project.ownerOrgId))}</span></div>
  <div><span>Architect</span><span>${esc(project.architectOrgId ? orgName(project.architectOrgId) : '—')}</span></div>
  <div><span>Location</span><span>${esc(project.location)}, ${esc(project.province)}</span></div>
  <div><span>Category</span><span>${esc(project.category)}</span></div>
  <div><span>Budget cap</span><span>${money(project.budgetCap)}</span></div>
  <div><span>Ownership rule</span><span>${esc(project.requirements.ownershipRule)}</span></div>
  <div><span>Bidding closes</span><span>${project.biddingClosesAt ? fmtDateTime(project.biddingClosesAt) : '—'}</span></div>
  <div><span>Opened</span><span>${project.openedAt ? fmtDateTime(project.openedAt) : '—'}</span></div>
</div>

<h2>Bids, compliance and scores</h2>
<table><thead><tr><th>Bidder</th><th>Amount</th><th>Compliance</th><th>Technical</th><th>Price</th><th>Total</th><th>Rank</th></tr></thead><tbody>${rows}</tbody></table>

${evaluationRows ? `<h2>Evaluation (${evaluation?.techWeight}% technical / ${evaluation?.priceWeight}% price)</h2>
<table><thead><tr><th>Rank</th><th>Bidder</th><th>Technical</th><th>Price</th><th>Total</th></tr></thead><tbody>${evaluationRows}</tbody></table>` : ''}

${
  winnerQuote
    ? `<h2>Winning price breakdown</h2>
<table><tbody>
<tr><td>Materials (${winnerQuote.lines.length} catalog lines)</td><td style="text-align:right">${money(winnerQuote.lines.reduce((s, l) => s + l.total, 0))}</td></tr>
<tr><td>Labour</td><td style="text-align:right">${money(winnerQuote.labour)}</td></tr>
<tr><td>Overheads</td><td style="text-align:right">${money(winnerQuote.overhead)}</td></tr>
<tr><td>Contingency</td><td style="text-align:right">${money(winnerQuote.contingency)}</td></tr>
<tr><td><strong>Total</strong></td><td style="text-align:right"><strong>${money(winnerQuote.total)}</strong></td></tr>
</tbody></table>`
    : ''
}

<h2>Audit trail</h2>
<table><thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Details</th></tr></thead><tbody>${auditRows}</tbody></table>

<p class="muted" style="margin-top:32px">Generated by Bid a Bilda. Figures are demo data. Use your browser's Print → Save as PDF to archive this pack.</p>
</body></html>`
}

export function downloadTenderPack(input: Parameters<typeof buildTenderPack>[0]) {
  const html = buildTenderPack(input)
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${input.award.tenderPackRef}.html`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
