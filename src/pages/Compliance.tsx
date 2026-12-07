import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money } from '../lib/format'
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react'
import { nowISO, screenBid } from '../lib/workflow'
import { Notice } from '../components/ui'

export default function Compliance() {
  const { id } = useParams()
  const {
    projects, bids, compliance, organisations, quotes, rules, currentUser,
    setProjects, setBids, setCompliance, addAudit, addNotification,
  } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="page">Project not found.</div>

  const orgName = (orgId: string) => organisations.find(o => o.id === orgId)?.name ?? orgId
  const projectBids = bids.filter(b => b.projectId === p.id)
  const results = compliance.filter(c => projectBids.some(b => b.id === c.bidId))
  const canManage = currentUser.role === 'owner' || currentUser.role === 'admin'
  const canScreen = canManage && (p.status === 'closed' || p.status === 'screened') && projectBids.length > 0

  function runScreening() {
    const at = nowISO()
    const computed = projectBids.map(b => {
      const org = organisations.find(o => o.id === b.contractorOrgId)
      const quote = quotes.find(q => q.id === b.quoteId)
      if (!org || !quote) return null
      return screenBid(p!, org, quote, rules, b.id, at)
    }).filter(Boolean) as ReturnType<typeof screenBid>[]

    setCompliance(prev => [...prev.filter(c => !projectBids.some(b => b.id === c.bidId)), ...computed])
    setBids(prev => prev.map(b => {
      const r = computed.find(x => x.bidId === b.id)
      if (!r) return b
      if (r.passed) return { ...b, status: 'screened', notes: undefined }
      return { ...b, status: 'rejected', notes: `Rejected at compliance screening: ${r.checks.filter(c => !c.passed).map(c => c.reason).join(' ')}.` }
    }))
    setProjects(prev => prev.map(x => x.id === p!.id ? { ...x, status: 'screened' } : x))
    const passed = computed.filter(r => r.passed).length
    addAudit({ actor: 'system', role: 'admin', action: 'SCREEN_BIDS', entity: 'Project', entityId: p!.id, details: `Compliance screening complete: ${passed} compliant, ${computed.length - passed} rejected.` })
    addNotification({ toOrgId: p!.ownerOrgId, channel: 'email', title: 'Screening complete', body: `${p!.name}: ${passed} compliant, ${computed.length - passed} rejected.` })
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="page-title">Compliance Screening</h1>
          <p className="page-sub">{p.name} · {p.code} · {rules.filter(r => r.enabled).length} active rules.</p>
        </div>
        {canScreen && (
          <button onClick={runScreening} className="btn btn-primary">
            <ShieldCheck size={15} /> {results.length ? 'Re-run screening' : 'Run screening'}
          </button>
        )}
      </div>

      {projectBids.length === 0 && <Notice tone="warn">No bids to screen yet. Bids arrive while the tender is open and are opened together when bidding closes.</Notice>}

      {p.status === 'closed' && results.length === 0 && projectBids.length > 0 && (
        <Notice tone="info">Bids are opened. Run the screening to apply ownership, registration, tax, financial, debt, budget and document rules.</Notice>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="card p-4"><div className="text-xs text-slate-500">Bids screened</div><div className="text-xl font-bold mt-0.5">{results.length}</div></div>
          <div className="card p-4"><div className="text-xs text-slate-500">Compliant</div><div className="text-xl font-bold text-emerald-600 mt-0.5">{results.filter(r => r.passed).length}</div></div>
          <div className="card p-4 col-span-2 sm:col-span-1"><div className="text-xs text-slate-500">Rejected</div><div className="text-xl font-bold text-red-600 mt-0.5">{results.filter(r => !r.passed).length}</div></div>
        </div>
      )}

      <div className="space-y-4">
        {projectBids.map(b => {
          const c = results.find(x => x.bidId === b.id)
          const q = quotes.find(x => x.id === b.quoteId)
          return (
            <div key={b.id} className={`card p-4 sm:p-5 ${c ? (c.passed ? 'border-emerald-200' : 'border-red-200') : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900">{orgName(b.contractorOrgId)}</div>
                  <div className="text-xs text-slate-500">Bid {money(q?.total ?? 0)} · {b.status}</div>
                </div>
                {c ? (
                  <div className={`flex items-center gap-1.5 font-semibold text-sm ${c.passed ? 'text-emerald-600' : 'text-red-600'}`}>
                    {c.passed ? <><CheckCircle2 size={17} /> Compliant</> : <><XCircle size={17} /> Not compliant</>}
                  </div>
                ) : (
                  <span className="chip bg-slate-100 text-slate-600">not screened</span>
                )}
              </div>

              {c && (
                <div className="mt-4 grid sm:grid-cols-2 gap-2">
                  {c.checks.map(ch => (
                    <div key={ch.rule} className={`flex items-start gap-2 text-xs p-2.5 rounded ${ch.passed ? 'bg-emerald-50' : 'bg-red-50'}`}>
                      {ch.passed ? <CheckCircle2 size={13} className="text-emerald-600 mt-0.5 shrink-0" /> : <XCircle size={13} className="text-red-600 mt-0.5 shrink-0" />}
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900">{ch.label}</div>
                        <div className="text-slate-600">{ch.reason}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {c && !c.passed && (
                <div className="mt-3 flex items-start gap-2 text-xs text-red-700">
                  <AlertTriangle size={14} className="mt-0.5 shrink-0" /> Excluded from evaluation and notified with the reasons above.
                </div>
              )}
            </div>
          )
        })}
      </div>

      {p.status === 'screened' && (
        <Link to={`/evaluation/${p.id}`} className="btn btn-dark w-full sm:w-auto">Continue to evaluation <ArrowRight size={15} /></Link>
      )}
    </div>
  )
}
