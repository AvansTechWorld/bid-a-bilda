import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, fmtDateTime } from '../lib/format'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Gavel, ArrowRight, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { buildEvaluation, scoreBids } from '../lib/workflow'
import { Notice } from '../components/ui'

export default function Evaluation() {
  const { id } = useParams()
  const {
    projects, bids, evaluations, organisations, quotes, currentUser,
    setBids, setEvaluations, setProjects, addAudit, addNotification,
  } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="page">Project not found.</div>
  const project = p

  const orgName = (orgId: string) => organisations.find(o => o.id === orgId)?.name ?? orgId
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)
  const ev = evaluations.find(e => e.projectId === id)
  const projectBids = bids.filter(b => b.projectId === id)
  const compliant = projectBids.filter(b => b.status !== 'rejected')
  const canScore = currentUser.role === 'evaluator' || currentUser.role === 'admin'
  const [techWeight, setTechWeight] = useState(String(ev?.techWeight ?? 60))
  const [scores, setScores] = useState<Record<string, string>>(() =>
    Object.fromEntries(compliant.map(b => [b.id, String(b.technicalScore ?? 70)])),
  )
  const [saved, setSaved] = useState(false)

  const sorted = [...compliant].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99) || (b.totalScore ?? 0) - (a.totalScore ?? 0))
  const chartData = sorted.map(b => ({
    name: orgName(b.contractorOrgId).split(' ')[0],
    technical: b.technicalScore ?? 0,
    price: b.priceScore ?? 0,
    total: b.totalScore ?? 0,
  }))
  const scored = Boolean(ev) || (sorted.length > 0 && typeof sorted[0].rank === 'number')

  function finalise() {
    if (!canScore || compliant.length === 0) return
    const weight = Math.min(90, Math.max(10, Number(techWeight) || 60))
    const numeric = Object.fromEntries(Object.entries(scores).map(([k, v]) => [k, Number(v) || 0]))
    const ranked = scoreBids(compliant, quotes, numeric, weight)
    const rankMap = new Map(ranked.map(b => [b.id, b]))
    setBids(prev => prev.map(b => {
      const r = rankMap.get(b.id)
      if (!r) return b
      return { ...r, status: 'scored' as const }
    }))
    setEvaluations(prev => [...prev.filter(e => e.projectId !== project.id), buildEvaluation(project, ranked, weight, currentUser)])
    setProjects(prev => prev.map(x => x.id === project.id ? { ...x, status: 'scored' } : x))
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'SCORE_BIDS', entity: 'Evaluation', entityId: project.id, details: `Scored ${ranked.length} compliant bid(s) at ${weight}% technical / ${100 - weight}% price.` })
    addNotification({ toOrgId: project.ownerOrgId, channel: 'email', title: 'Evaluation complete', body: `${project.name}: ${ranked.length} bids scored and ranked. Award decision pending.` })
    setSaved(true)
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="page-title">Evaluation & Scoring</h1>
          <p className="page-sub">{project.name} · {project.code} · {compliant.length} compliant bid(s) in the pool.</p>
        </div>
        <span className="chip bg-slate-100 text-slate-700 capitalize">{project.status}</span>
      </div>

      {!ev && !canScore && <Notice tone="warn">Only the evaluation committee can score bids. Switch to David Mota (evaluator) from the user menu to continue the demo.</Notice>}

      {ev && (
        <div className="card-p flex flex-wrap items-center justify-between gap-3 text-sm">
          <div>
            Weights <span className="font-semibold">{ev.techWeight}% technical</span> · <span className="font-semibold">{ev.priceWeight}% price</span>
            <div className="text-xs text-slate-500 mt-0.5">Finalised {fmtDateTime(ev.evaluatedAt)} · price score is relative to the lowest compliant bid.</div>
          </div>
          {project.status === 'scored' && canScore && <Link to={`/award/${project.id}`} className="btn btn-primary"><Gavel size={15} /> Record award</Link>}
        </div>
      )}

      {!ev && compliant.length > 0 && canScore && (
        <div className="card-p">
          <h2 className="section-title mb-1">Technical scoring</h2>
          <p className="text-xs text-slate-500 mb-4">Enter each bid's technical score. Price scores and ranks are calculated when you finalise.</p>
          <div className="max-w-[12rem] mb-4">
            <label className="label" htmlFor="weights">Technical weighting: {techWeight}%</label>
            <input id="weights" type="range" min={10} max={90} step={5} value={techWeight} onChange={e => setTechWeight(e.target.value)} className="w-full accent-amber-500" />
            <div className="text-[11px] text-slate-500">Price weighting: {100 - Number(techWeight)}%</div>
          </div>
          <div className="space-y-2">
            {compliant.map(b => {
              const q = quoteFor(b.quoteId)
              return (
                <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 p-3 border border-slate-100 rounded-md">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900 truncate">{orgName(b.contractorOrgId)}</div>
                    <div className="text-xs text-slate-500">Bid {money(q?.total ?? 0)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      aria-label={`Technical score for ${orgName(b.contractorOrgId)}`}
                      value={scores[b.id] ?? ''}
                      onChange={e => setScores(s => ({ ...s, [b.id]: e.target.value.replace(/[^\d]/g, '') }))}
                      inputMode="numeric"
                      className="input w-20 text-center"
                    />
                    <span className="text-xs text-slate-500">/ 100</span>
                  </div>
                </div>
              )
            })}
          </div>
          <button onClick={finalise} className="btn btn-primary w-full sm:w-auto mt-4">Finalise scoring & ranking</button>
        </div>
      )}

      {saved && <Notice tone="success"><span className="inline-flex items-center gap-2"><CheckCircle2 size={14} /> Scores saved, ranks calculated and the project moved to "scored".</span></Notice>}

      {scored && chartData.length > 0 && (
        <>
          <div className="card p-3 sm:p-5">
            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="technical" fill="#f59e0b" name="Technical" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="price" fill="#3b82f6" name="Price" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="total" fill="#10b981" name="Total" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card hidden md:block overflow-hidden">
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th className="th">Rank</th><th className="th">Contractor</th><th className="th text-right">Bid amount</th>
                    <th className="th text-right">Technical</th><th className="th text-right">Price</th><th className="th text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map(b => (
                    <tr key={b.id} className={`tr ${b.rank === 1 ? 'bg-emerald-50/60' : ''}`}>
                      <td className="td font-bold">{b.rank ?? '—'}</td>
                      <td className="td">{orgName(b.contractorOrgId)}</td>
                      <td className="td text-right whitespace-nowrap">{money(quoteFor(b.quoteId)?.total ?? 0)}</td>
                      <td className="td text-right">{b.technicalScore}</td>
                      <td className="td text-right">{b.priceScore}</td>
                      <td className="td text-right font-bold">{(b.totalScore ?? 0).toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="md:hidden space-y-2">
            {sorted.map(b => (
              <div key={b.id} className={`card p-3 ${b.rank === 1 ? 'border-emerald-300 bg-emerald-50/50' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900">{b.rank === 1 ? '★ ' : ''}{orgName(b.contractorOrgId)}</div>
                    <div className="text-[11px] text-slate-500">Rank {b.rank ?? '—'} · tech {b.technicalScore} · price {b.priceScore}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold">{(b.totalScore ?? 0).toFixed(1)}</div>
                    <div className="text-[11px] text-slate-500">{money(quoteFor(b.quoteId)?.total ?? 0)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {project.status === 'scored' && (
            <Link to={`/award/${project.id}`} className="btn btn-primary w-full sm:w-auto">Continue to award <ArrowRight size={15} /></Link>
          )}
        </>
      )}

      {compliant.length === 0 && (
        <Notice tone="warn">No compliant bids to evaluate. Bids must be opened and screened first.</Notice>
      )}
    </div>
  )
}
