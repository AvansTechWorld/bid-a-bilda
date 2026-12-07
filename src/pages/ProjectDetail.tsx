import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, statusColor, statusLabel, fmtDateTime } from '../lib/format'
import { Lock, Award, FileText, Plus, ShieldCheck, Gavel, RefreshCw, ArrowRight, CheckCircle2 } from 'lucide-react'
import type { Project } from '../lib/types'
import { addDays, nowISO, screenBid } from '../lib/workflow'
import { Notice } from '../components/ui'

const steps = [
  { key: 'draft', label: 'Draft' },
  { key: 'published', label: 'Published' },
  { key: 'bidding', label: 'Bidding' },
  { key: 'closed', label: 'Bids closed' },
  { key: 'screened', label: 'Screened' },
  { key: 'scored', label: 'Scored' },
  { key: 'awarded', label: 'Awarded' },
]

export default function ProjectDetail() {
  const { id } = useParams()
  const {
    projects, organisations, bids, awards, quotes, compliance, rules, currentUser,
    setProjects, setBids, setCompliance, addAudit, addNotification,
  } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="page">Project not found.</div>

  const owner = organisations.find(o => o.id === p.ownerOrgId)
  const architect = organisations.find(o => o.id === p.architectOrgId)
  const award = awards.find(a => a.projectId === p.id)
  const projectBids = bids.filter(b => b.projectId === p.id)
  const compliant = projectBids.filter(b => b.status !== 'rejected')
  const rejected = projectBids.filter(b => b.status === 'rejected')
  const canManage = currentUser.role === 'owner' || currentUser.role === 'admin'
  const idx = steps.findIndex(s => s.key === p.status)
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)

  function updateProject(patch: Partial<Project>) {
    setProjects(prev => prev.map(x => x.id === p!.id ? { ...x, ...patch } : x))
  }

  function publish() {
    const at = nowISO()
    updateProject({ status: 'bidding', publishedAt: at, biddingClosesAt: addDays(p!.requirements.biddingPeriodDays) })
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'PUBLISH_TENDER', entity: 'Project', entityId: p!.id, details: `Published tender ${p!.code}; bidding period ${p!.requirements.biddingPeriodDays} days.` })
    organisations.filter(o => o.type === 'contractor').forEach(o => {
      addNotification({ toOrgId: o.id, channel: 'email', title: 'New tender published', body: `${p!.name} (${money(p!.budgetCap)}) is open for sealed bids.` })
    })
  }

  function closeBidding() {
    const at = nowISO()
    setProjects(prev => prev.map(x => x.id === p!.id ? { ...x, status: 'closed', openedAt: at } : x))
    setBids(prev => prev.map(b => b.projectId === p!.id ? { ...b, openedAt: at, status: 'opened' } : b))
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'CLOSE_BIDDING', entity: 'Project', entityId: p!.id, details: `Closed bidding with ${projectBids.length} bid(s) received.` })
    addAudit({ actor: 'system', role: 'admin', action: 'OPEN_BIDS', entity: 'Project', entityId: p!.id, details: 'Opened all sealed bids simultaneously.' })
    addNotification({ toOrgId: p!.ownerOrgId, channel: 'email', title: 'Bids opened', body: `${projectBids.length} sealed bid(s) were opened for ${p!.name}.` })
  }

  function reTender() {
    updateProject({ status: 'bidding', biddingClosesAt: addDays(p!.requirements.biddingPeriodDays), openedAt: undefined })
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'RE_TENDER', entity: 'Project', entityId: p!.id, details: 'No valid bids received; tender reopened for a new bidding window.' })
  }

  function runScreening() {
    const at = nowISO()
    const targets = bids.filter(b => b.projectId === p!.id)
    const results = targets.map(b => {
      const org = organisations.find(o => o.id === b.contractorOrgId)
      const quote = quotes.find(q => q.id === b.quoteId)
      if (!org || !quote) return null
      return screenBid(p!, org, quote, rules, b.id, at)
    }).filter(Boolean) as ReturnType<typeof screenBid>[]

    setCompliance(prev => [...prev.filter(c => !targets.some(b => b.id === c.bidId)), ...results])
    setBids(prev => prev.map(b => {
      const r = results.find(x => x.bidId === b.id)
      if (!r) return b
      if (r.passed) return { ...b, status: 'screened', notes: undefined }
      const failed = r.checks.filter(c => !c.passed).map(c => c.reason).join(' ')
      return { ...b, status: 'rejected', notes: `Rejected at compliance screening: ${failed}.` }
    }))
    setProjects(prev => prev.map(x => x.id === p!.id ? { ...x, status: 'screened' } : x))

    const passed = results.filter(r => r.passed).length
    const failed = results.length - passed
    addAudit({ actor: 'system', role: 'admin', action: 'SCREEN_BIDS', entity: 'Project', entityId: p!.id, details: `Compliance screening complete: ${passed} compliant, ${failed} rejected.` })
    results.filter(r => !r.passed).forEach(r => {
      const bid = targets.find(b => b.id === r.bidId)
      if (!bid) return
      addNotification({ toOrgId: bid.contractorOrgId, channel: 'email', title: 'Bid not compliant', body: `Your bid for ${p!.name} was rejected: ${r.checks.filter(c => !c.passed).map(c => c.reason).join(' ')}` })
    })
    addNotification({ toOrgId: p!.ownerOrgId, channel: 'email', title: 'Screening complete', body: `${p!.name}: ${passed} compliant, ${failed} rejected.` })
  }

  const next: { title: string; body: string; cta?: { label: string; onClick: () => void; disabled?: boolean }; link?: { label: string; to: string } } | null = (() => {
    if (p.status === 'draft') return {
      title: 'Draft ready to advertise',
      body: `Publishing notifies ${organisations.filter(o => o.type === 'contractor').length} registered contractors and opens bidding for ${p.requirements.biddingPeriodDays} days.`,
      cta: canManage ? { label: 'Publish tender', onClick: publish } : undefined,
    }
    if (p.status === 'published' || p.status === 'bidding') return projectBids.length === 0
      ? { title: 'No sealed bids yet', body: 'Bidders can submit from the sealed bids page. Close bidding once submissions are in, or re-tender if the window expires empty.', link: { label: 'Open sealed bids', to: `/bids/${p.id}` } }
      : { title: `${projectBids.length} sealed bid${projectBids.length === 1 ? '' : 's'} received`, body: 'Closing bidding reveals every bid at once, then the compliance rules run against the project requirements.', cta: canManage ? { label: 'Close bidding & open bids', onClick: closeBidding } : undefined }
    if (p.status === 'closed') return compliant.length === 0
      ? { title: 'No valid bids to evaluate', body: 'Every bid was rejected or none were received. Reopen the tender for a new window.', cta: canManage ? { label: 'Re-tender', onClick: reTender } : undefined }
      : { title: 'Bids opened — screening pending', body: `Run the ${rules.filter(r => r.enabled).length} enabled compliance rules against ${projectBids.length} bid(s). Failed bidders are notified with reasons.`, cta: canManage ? { label: 'Run compliance screening', onClick: runScreening } : undefined }
    if (p.status === 'screened') return {
      title: `${compliant.length} compliant bid${compliant.length === 1 ? '' : 's'} ready to score`,
      body: 'The evaluation committee scores technical merit; price scores are calculated relative to the lowest compliant bid.',
      link: { label: 'Go to evaluation', to: `/evaluation/${p.id}` },
    }
    if (p.status === 'scored') return {
      title: 'Scoring final — award pending',
      body: 'The highest-ranked bid can be awarded. The award compiles the tender pack and notifies the winner.',
      link: { label: 'Record award', to: `/award/${p.id}` },
    }
    return award
      ? { title: 'Contract awarded', body: `${organisations.find(o => o.id === award.contractorOrgId)?.name} won at ${money(award.amount)}. The tender pack is compiled and the audit trail is complete.`, link: { label: 'View award & pack', to: `/award/${p.id}` } }
      : { title: 'Awarded', body: 'Award recorded.' }
  })()

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs text-slate-500 font-mono">{p.code}</div>
          <h1 className="page-title">{p.name}</h1>
          <p className="page-sub max-w-2xl">{p.description}</p>
        </div>
        <span className={`chip text-sm px-3 py-1 ${statusColor(p.status)}`}>{statusLabel(p.status)}</span>
      </div>

      <div className="card p-4 sm:p-5">
        <h2 className="section-title mb-3">Workflow progress</h2>
        <ol className="flex flex-wrap items-center gap-1.5 pb-1">
          {steps.map((s, i) => (
            <li key={s.key} className="flex items-center gap-1.5 shrink-0">
              <span className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap ${i <= idx ? 'bg-amber-500 text-slate-900' : 'bg-slate-100 text-slate-500'}`} aria-current={i === idx ? 'step' : undefined}>
                {s.label}
              </span>
              {i < steps.length - 1 && <span className={`w-3 sm:w-6 h-0.5 ${i < idx ? 'bg-amber-500' : 'bg-slate-200'}`} />}
            </li>
          ))}
        </ol>
      </div>

      {next && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="min-w-0">
              <div className="font-semibold text-slate-900 flex items-center gap-2"><ArrowRight size={16} className="text-amber-600 shrink-0" /> {next.title}</div>
              <div className="text-sm text-slate-600 mt-1">{next.body}</div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {next.cta && <button onClick={next.cta.onClick} className="btn btn-primary">{next.cta.label}</button>}
              {next.link && <Link to={next.link.to} className="btn btn-dark">{next.link.label}</Link>}
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
        <div className="card-p space-y-2.5">
          <h2 className="section-title mb-1">Project details</h2>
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
        <div className="card-p space-y-2.5">
          <h2 className="section-title mb-1">Screening rules</h2>
          <Detail label="Ownership rule" value={p.requirements.ownershipRule === 'national-only' ? '100% national' : p.requirements.ownershipRule === 'local-content-50' ? '50% local content' : 'Open'} />
          <Detail label="Tax clearance" value={p.requirements.taxClearanceRequired ? 'Required' : 'Not required'} />
          <Detail label="Financial statements" value={p.requirements.financialStatementsRequired ? 'Required' : 'Not required'} />
          <Detail label="Debt check" value={p.requirements.debtCheck ? 'Enabled' : 'Disabled'} />
          <Detail label="Budget cap enforced" value={p.requirements.budgetCapEnforced ? 'Yes' : 'No'} />
          <Detail label="Tender validity" value={`${p.requirements.tenderValidityDays} days`} />
          <Detail label="Bidding period" value={`${p.requirements.biddingPeriodDays} days`} />
          <Link to="/admin" className="text-xs link inline-flex items-center gap-1 pt-1"><ShieldCheck size={12} /> Rules are configurable in Administration</Link>
        </div>
      </div>

      <div className="card-p">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="section-title">Bid status</h2>
          <span className="text-xs text-slate-500">{projectBids.length} received · {compliant.length} compliant · {rejected.length} rejected</span>
        </div>
        {projectBids.length === 0
          ? <Notice>No bids submitted yet. Registered contractors can submit a sealed bid while the tender is open.</Notice>
          : (
            <div className="grid sm:grid-cols-2 gap-2">
              {projectBids.map(b => {
                const org = organisations.find(o => o.id === b.contractorOrgId)
                const q = quoteFor(b.quoteId)
                return (
                  <div key={b.id} className={`rounded-md border p-3 text-sm ${b.status === 'rejected' ? 'border-red-200 bg-red-50/50' : 'border-slate-200'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900 truncate">{org?.name}</div>
                        <div className="text-xs text-slate-500 capitalize">{b.status}{typeof b.rank === 'number' ? ` · rank ${b.rank}` : ''}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-semibold text-slate-900">{b.openedAt ? money(q?.total ?? 0) : 'Sealed'}</div>
                        {typeof b.totalScore === 'number' && <div className="text-xs text-slate-500">{b.totalScore.toFixed(1)}/100</div>}
                      </div>
                    </div>
                    {b.notes && <div className="text-[11px] text-red-700 mt-1">{b.notes}</div>}
                  </div>
                )
              })}
            </div>
          )}
      </div>

      <div className="card-p">
        <h2 className="section-title mb-3">Tender modules</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <ModuleLink to={`/boq/${p.id}`} icon={FileText} label="Bill of Quantities" />
          <ModuleLink to={`/quotes/${p.id}`} icon={FileText} label="Quotes & pricing" />
          <ModuleLink to={`/bids/${p.id}`} icon={Lock} label="Sealed bids" />
          <ModuleLink to={`/compliance/${p.id}`} icon={ShieldCheck} label="Compliance" count={compliance.filter(c => projectBids.some(b => b.id === c.bidId)).length} />
          <ModuleLink to={`/evaluation/${p.id}`} icon={Gavel} label="Evaluation" />
          <ModuleLink to={`/award/${p.id}`} icon={Award} label="Award & pack" />
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {canManage && (p.status === 'closed' || p.status === 'screened') && (
            <button onClick={runScreening} className="btn btn-ghost text-xs"><RefreshCw size={14} /> Re-run screening</button>
          )}
          {canManage && (p.status === 'published' || p.status === 'bidding') && projectBids.length === 0 && (
            <button onClick={reTender} className="btn btn-ghost text-xs"><RefreshCw size={14} /> Reset bidding window</button>
          )}
          {canManage && p.status === 'draft' && (
            <Link to={`/boq/${p.id}`} className="btn btn-ghost text-xs"><Plus size={14} /> Review BoQ before publishing</Link>
          )}
        </div>
      </div>

      {award && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
          <div className="font-semibold text-emerald-800 flex items-center gap-2"><CheckCircle2 size={16} /> Awarded</div>
          <div className="text-sm text-emerald-700 mt-1">{award.notes}</div>
          <div className="text-xs text-emerald-700 mt-2">Amount {money(award.amount)} · Pack {award.tenderPackRef} · {fmtDateTime(award.awardedAt)}</div>
        </div>
      )}
    </div>
  )
}

function Detail({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-900 text-right break-words">{value ?? '—'}</span>
    </div>
  )
}

function ModuleLink({ to, icon: Icon, label, count }: { to: string; icon: React.ComponentType<{ size?: number }>; label: string; count?: number }) {
  return (
    <Link to={to} className="flex items-center gap-2 border border-slate-200 rounded-md px-3 py-2.5 text-xs sm:text-sm hover:bg-slate-50 min-h-11">
      <Icon size={15} />
      <span className="flex-1">{label}</span>
      {typeof count === 'number' && count > 0 && <span className="text-[10px] bg-slate-100 rounded-full px-1.5 py-0.5">{count}</span>}
    </Link>
  )
}
