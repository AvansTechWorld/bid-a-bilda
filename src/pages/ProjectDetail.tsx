import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, statusColor, statusLabel, fmtDateTime } from '../lib/format'
import { Lock, Award, FileText } from 'lucide-react'

export default function ProjectDetail() {
  const { id } = useParams()
  const { projects, organisations, bids, awards } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="p-6">Project not found.</div>
  const owner = organisations.find(o => o.id === p.ownerOrgId)
  const architect = organisations.find(o => o.id === p.architectOrgId)
  const award = awards.find(a => a.projectId === p.id)
  const projectBids = bids.filter(b => b.projectId === p.id)

  const steps = [
    { key: 'draft', label: 'Draft' },
    { key: 'published', label: 'Published' },
    { key: 'bidding', label: 'Bidding open' },
    { key: 'closed', label: 'Bids closed' },
    { key: 'screened', label: 'Screened' },
    { key: 'scored', label: 'Scored' },
    { key: 'awarded', label: 'Awarded' },
  ]
  const idx = steps.findIndex(s => s.key === p.status)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 font-mono">{p.code}</div>
          <h1 className="text-2xl font-bold text-slate-900">{p.name}</h1>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">{p.description}</p>
        </div>
        <span className={`text-sm px-3 py-1 rounded-full ${statusColor(p.status)}`}>{statusLabel(p.status)}</span>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900 mb-3">Workflow progress</h2>
        <div className="flex items-center gap-2 overflow-x-auto">
          {steps.map((s,i) => (
            <div key={s.key} className="flex items-center gap-2">
              <div className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${i <= idx ? 'bg-amber-500 text-slate-900' : 'bg-slate-100 text-slate-500'}`}>{s.label}</div>
              {i < steps.length - 1 && <div className={`w-6 h-0.5 ${i < idx ? 'bg-amber-500' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-slate-200 p-5 space-y-3">
          <h2 className="font-semibold text-slate-900">Project details</h2>
          <Detail label="Owner" value={owner?.name} />
          <Detail label="Architect" value={architect?.name ?? '—'} />
          <Detail label="Location" value={`${p.location}, ${p.province}`} />
          <Detail label="Budget cap" value={money(p.budgetCap)} />
          <Detail label="Category" value={p.category} />
          <Detail label="Published" value={p.publishedAt ? fmtDateTime(p.publishedAt) : '—'} />
          <Detail label="Bidding closes" value={p.biddingClosesAt ? fmtDateTime(p.biddingClosesAt) : '—'} />
          <Detail label="Opened" value={p.openedAt ? fmtDateTime(p.openedAt) : '—'} />
          <Detail label="Awarded" value={p.awardedAt ? fmtDateTime(p.awardedAt) : '—'} />
        </div>
        <div className="bg-white rounded-lg border border-slate-200 p-5 space-y-3">
          <h2 className="font-semibold text-slate-900">Requirements (screening rules)</h2>
          <Detail label="Ownership rule" value={p.requirements.ownershipRule} />
          <Detail label="Local content min" value={`${p.requirements.localContentMin}%`} />
          <Detail label="Tax clearance" value={p.requirements.taxClearanceRequired ? 'Required' : 'Not required'} />
          <Detail label="Financial statements" value={p.requirements.financialStatementsRequired ? 'Required' : 'Not required'} />
          <Detail label="Debt check" value={p.requirements.debtCheck ? 'Enabled' : 'Disabled'} />
          <Detail label="Budget cap enforced" value={p.requirements.budgetCapEnforced ? 'Yes' : 'No'} />
          <Detail label="Tender validity" value={`${p.requirements.tenderValidityDays} days`} />
          <Detail label="Bidding period" value={`${p.requirements.biddingPeriodDays} days`} />
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900 mb-3">Module actions</h2>
        <div className="flex flex-wrap gap-2">
          <Link to={`/boq/${p.id}`} className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2"><FileText size={14} /> Bill of Quantities</Link>
          <Link to={`/quotes/${p.id}`} className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2"><FileText size={14} /> Quotes &amp; bids</Link>
          <Link to={`/bids/${p.id}`} className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2"><Lock size={14} /> Sealed bids</Link>
          <Link to={`/compliance/${p.id}`} className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2"><ShieldIcon /> Compliance screening</Link>
          <Link to={`/evaluation/${p.id}`} className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2"><Award size={14} /> Evaluation &amp; scoring</Link>
          <Link to={`/award/${p.id}`} className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50 flex items-center gap-2"><Award size={14} /> Award &amp; tender pack</Link>
        </div>
      </div>

      {award && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5">
          <div className="font-semibold text-emerald-800">Awarded</div>
          <div className="text-sm text-emerald-700 mt-1">{award.notes}</div>
          <div className="text-xs text-emerald-600 mt-2">Amount: {money(award.amount)} · Tender pack: {award.tenderPackRef} · {fmtDateTime(award.awardedAt)}</div>
        </div>
      )}

      <div className="text-xs text-slate-400">{projectBids.length} bid(s) on this project.</div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-900 text-right">{value}</span>
    </div>
  )
}
function ShieldIcon() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> }
