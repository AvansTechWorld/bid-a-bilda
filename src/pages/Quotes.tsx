import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money } from '../lib/format'
import { Lock } from 'lucide-react'

export default function Quotes() {
  const { id } = useParams()
  const { projects, quotes, organisations: orgs } = useApp()
  const p = projects.find(x => x.id === id)
  const qs = quotes.filter(q => q.projectId === id)
  if (!p) return <div className="p-6">Project not found.</div>

  const orgName = (id: string) => orgs.find(o => o.id === id)?.name ?? id

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Quotes &amp; Bids</h1>
        <p className="text-slate-600 text-sm">{p.name} · {p.code} · contractor pricing built from the catalog.</p>
      </div>
      <div className="space-y-4">
        {qs.map(q => {
          const mats = q.lines.reduce((s,l) => s + l.total, 0)
          return (
            <div key={q.id} className="bg-white rounded-lg border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{orgName(q.contractorOrgId)}</div>
                  <div className="text-xs text-slate-500">Submitted {q.submittedAt.slice(0,10)} · {q.sealed ? <span className="inline-flex items-center gap-1"><Lock size={10} /> sealed</span> : 'opened'}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-slate-900">{money(q.total)}</div>
                  <div className="text-xs text-slate-500">Total bid</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3 mt-4 text-xs">
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Materials</div><div className="font-medium">{money(mats)}</div></div>
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Labour</div><div className="font-medium">{money(q.labour)}</div></div>
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Overheads</div><div className="font-medium">{money(q.overhead)}</div></div>
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Contingency</div><div className="font-medium">{money(q.contingency)}</div></div>
              </div>
            </div>
          )
        })}
      </div>
      {qs.length === 0 && <div className="text-slate-500 text-sm">No quotes yet.</div>}
    </div>
  )
}
