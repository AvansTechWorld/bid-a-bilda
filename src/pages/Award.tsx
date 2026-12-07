import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, fmtDateTime } from '../lib/format'
import { Gavel, Download, CheckCircle2, ArrowRight } from 'lucide-react'
import { buildAward } from '../lib/workflow'
import { downloadTenderPack } from '../lib/pack'
import { Notice } from '../components/ui'

export default function AwardPage() {
  const { id } = useParams()
  const {
    projects, bids, awards, organisations, quotes, compliance, evaluations, audit, currentUser,
    setAwards, setBids, setProjects, addAudit, addNotification,
  } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="page">Project not found.</div>

  const award = awards.find(a => a.projectId === id)
  const orgName = (orgId: string) => organisations.find(o => o.id === orgId)?.name ?? orgId
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)
  const projectBids = bids.filter(b => b.projectId === id)
  const compliant = projectBids.filter(b => b.status !== 'rejected')
  const ranked = [...compliant].filter(b => typeof b.rank === 'number').sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99))
  const recommended = ranked[0]
  const canAward = (currentUser.role === 'evaluator' || currentUser.role === 'admin') && p.status === 'scored' && !award
  const evaluation = evaluations.find(e => e.projectId === id)

  function recordAward() {
    if (!recommended || !canAward) return
    const quote = quotes.find(q => q.id === recommended.quoteId)
    if (!quote) return
    const record = buildAward(p!, recommended, quote, currentUser)
    setAwards(prev => [...prev, record])
    setBids(prev => prev.map(b => b.projectId === p!.id ? (b.id === recommended.id ? { ...b, status: 'awarded' } : b) : b))
    setProjects(prev => prev.map(x => x.id === p!.id ? { ...x, status: 'awarded', awardedAt: record.awardedAt } : x))
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'AWARD', entity: 'Award', entityId: p!.id, details: `Awarded to ${orgName(recommended.contractorOrgId)} (${money(record.amount)}).` })
    addAudit({ actor: 'system', role: 'admin', action: 'COMPILE_PACK', entity: 'TenderPack', entityId: record.tenderPackRef, details: 'Compiled tender pack with index.' })
    addNotification({ toOrgId: recommended.contractorOrgId, channel: 'email', title: 'Award notice', body: `You have been awarded ${p!.name} (${money(record.amount)}). Contract to follow.` })
    compliant.filter(b => b.id !== recommended.id).forEach(b => {
      addNotification({ toOrgId: b.contractorOrgId, channel: 'email', title: 'Tender outcome', body: `Your bid for ${p!.name} was unsuccessful. The award was made to the highest-ranked compliant bid.` })
    })
  }

  function download() {
    if (!award) return
    downloadTenderPack({ project: p!, award, bids, quotes, compliance, evaluation, organisations, audit })
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="page-title">Award & Tender Pack</h1>
          <p className="page-sub">{p.name} · {p.code}</p>
        </div>
        <span className="chip bg-slate-100 text-slate-700 capitalize">{p.status}</span>
      </div>

      {award ? (
        <>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 sm:p-6">
            <div className="text-xs sm:text-sm text-emerald-700 font-semibold flex items-center gap-2"><CheckCircle2 size={15} /> Awarded to</div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-900 mt-1">{orgName(award.contractorOrgId)}</div>
            <div className="text-sm text-emerald-700 mt-2">{money(award.amount)} · {fmtDateTime(award.awardedAt)}</div>
            <div className="text-sm text-emerald-700 mt-1">{award.notes}</div>
          </div>

          <div className="card-p">
            <h2 className="section-title mb-2">Tender pack</h2>
            <div className="text-sm text-slate-600">Reference <span className="font-mono">{award.tenderPackRef}</span></div>
            <div className="text-xs text-slate-600 mt-1">Project details, bids, compliance results, scoring, award decision and audit trail in one document. Opens in a new tab; use Print → Save as PDF to archive.</div>
            <button onClick={download} className="btn btn-dark mt-4 w-full sm:w-auto"><Download size={15} /> Download tender pack</button>
          </div>

          {evaluation && (
            <div className="card overflow-hidden">
              <div className="px-4 sm:px-5 py-3 border-b border-slate-100">
                <h2 className="section-title">Final ranking</h2>
                <div className="text-xs text-slate-500">{evaluation.techWeight}% technical · {evaluation.priceWeight}% price</div>
              </div>
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th className="th">Rank</th><th className="th">Contractor</th><th className="th text-right">Bid</th><th className="th text-right">Score</th></tr></thead>
                  <tbody>
                    {[...evaluation.bids].sort((a, b) => a.rank - b.rank).map(e => {
                      const b = bids.find(x => x.id === e.bidId)
                      const q = b ? quoteFor(b.quoteId) : undefined
                      return (
                        <tr key={e.bidId} className={`tr ${e.rank === 1 ? 'bg-emerald-50/60' : ''}`}>
                          <td className="td font-bold">{e.rank}</td>
                          <td className="td">{b ? orgName(b.contractorOrgId) : e.bidId}</td>
                          <td className="td text-right whitespace-nowrap">{money(q?.total ?? 0)}</td>
                          <td className="td text-right font-semibold">{e.totalScore.toFixed(1)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <Link to={`/projects/${p.id}`} className="btn btn-ghost w-full sm:w-auto">Back to project <ArrowRight size={15} /></Link>
        </>
      ) : p.status === 'scored' && recommended ? (
        <>
          <Notice tone="info">Scoring is final. The highest-ranked substantially responsive bid is recommended for award.</Notice>
          <div className="card-p">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs text-slate-500">Recommended bidder · rank {recommended.rank}</div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 mt-1">{orgName(recommended.contractorOrgId)}</div>
                <div className="text-sm text-slate-600">{money(quoteFor(recommended.quoteId)?.total ?? 0)} · score {(recommended.totalScore ?? 0).toFixed(1)}/100</div>
              </div>
              {canAward && <button onClick={recordAward} className="btn btn-primary w-full sm:w-auto"><Gavel size={15} /> Record award</button>}
            </div>
          </div>
          {!canAward && <Notice tone="warn">Switch to an evaluator or administrator to record the award.</Notice>}
        </>
      ) : (
        <Notice tone="warn">
          No award yet. {p.status === 'screened' ? <>The evaluation committee needs to score the bids first.</> : <>Bids must be opened, screened and scored before an award can be recorded.</>}
          {' '}<Link to={`/evaluation/${p.id}`} className="link">Open evaluation</Link>.
        </Notice>
      )}
    </div>
  )
}
