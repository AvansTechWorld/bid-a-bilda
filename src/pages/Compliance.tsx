import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money } from '../lib/format'
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'

export default function Compliance() {
  const { id } = useParams()
  const { projects, bids, compliance, organisations, quotes } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="p-6">Project not found.</div>
  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Compliance Screening</h1>
        <p className="text-slate-600 text-sm">{p.name} · {p.code} · automatic screening against configurable rules.</p>
      </div>
      <div className="space-y-4">
        {bids.filter(b => b.projectId === id).map(b => {
          const c = compliance.find(x => x.bidId === b.id)
          const q = quoteFor(b.quoteId)
          return (
            <div key={b.id} className={`bg-white rounded-lg border p-5 ${c?.passed ? 'border-emerald-200' : 'border-red-200'}`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{orgName(b.contractorOrgId)}</div>
                  <div className="text-xs text-slate-500">Bid {money(q?.total ?? 0)}</div>
                </div>
                <div className={`flex items-center gap-2 font-semibold ${c?.passed ? 'text-emerald-600' : 'text-red-600'}`}>
                  {c?.passed ? <><CheckCircle2 size={18} /> Compliant</> : <><XCircle size={18} /> Not compliant</>}
                </div>
              </div>
              <div className="mt-4 grid sm:grid-cols-2 gap-2">
                {c?.checks.map(ch => (
                  <div key={ch.rule} className={`flex items-start gap-2 text-xs p-2 rounded ${ch.passed ? 'bg-emerald-50' : 'bg-red-50'}`}>
                    {ch.passed ? <CheckCircle2 size={12} className="text-emerald-600 mt-0.5" /> : <XCircle size={12} className="text-red-600 mt-0.5" />}
                    <div>
                      <div className="font-medium text-slate-900">{ch.label}</div>
                      <div className="text-slate-600">{ch.reason}</div>
                    </div>
                  </div>
                ))}
              </div>
              {!c?.passed && (
                <div className="mt-3 flex items-center gap-2 text-xs text-red-700">
                  <AlertTriangle size={14} /> Bid rejected from evaluation.
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
