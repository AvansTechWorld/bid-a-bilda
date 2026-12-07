import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, fmtDateTime } from '../lib/format'
import { Lock, Unlock } from 'lucide-react'

export default function Bids() {
  const { id } = useParams()
  const { projects, bids, quotes, organisations } = useApp()
  const p = projects.find(x => x.id === id)
  const bs = bids.filter(b => b.projectId === id)
  if (!p) return <div className="p-6">Project not found.</div>
  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sealed Bids</h1>
        <p className="text-slate-600 text-sm">{p.name} · {p.code} · bids remain sealed until the owner closes bidding.</p>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 p-4 text-sm text-slate-600 flex items-center gap-2">
        <Lock size={14} /> All bids are opened simultaneously by the system when bidding closes. Manual opening is recorded in the audit trail.
      </div>
      <div className="space-y-3">
        {bs.map(b => {
          const q = quoteFor(b.quoteId)
          return (
            <div key={b.id} className="bg-white rounded-lg border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{orgName(b.contractorOrgId)}</div>
                  <div className="text-xs text-slate-500">Submitted {fmtDateTime(b.submittedAt)} · {b.openedAt ? <span className="inline-flex items-center gap-1 text-emerald-600"><Unlock size={10} /> opened {fmtDateTime(b.openedAt)}</span> : 'sealed'}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-slate-900">{q ? money(q.total) : '—'}</div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${b.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>{b.status}</span>
                </div>
              </div>
              {b.notes && <div className="mt-2 text-xs text-red-600">{b.notes}</div>}
            </div>
          )
        })}
      </div>
      {bs.length === 0 && <div className="text-slate-500 text-sm">No bids yet.</div>}
    </div>
  )
}
