import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, fmtDateTime } from '../lib/format'
import { Lock, Unlock } from 'lucide-react'
import { Notice } from '../components/ui'

export default function Quotes() {
  const { id } = useParams()
  const { projects, quotes, organisations: orgs } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="page">Project not found.</div>
  const qs = quotes.filter(q => q.projectId === id)
  const orgName = (orgId: string) => orgs.find(o => o.id === orgId)?.name ?? orgId
  const anyOpened = qs.some(q => !q.sealed)

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Quotes & Pricing</h1>
        <p className="page-sub">{p.name} · {p.code} · contractor pricing built from the catalog and bill of quantities.</p>
      </div>

      <Notice tone={anyOpened ? 'info' : 'warn'}>
        <span className="inline-flex items-start gap-2">
          {anyOpened ? <Unlock size={14} className="mt-0.5 shrink-0" /> : <Lock size={14} className="mt-0.5 shrink-0" />}
          {anyOpened
            ? 'Bidding has closed: quote breakdowns are visible to the evaluation committee.'
            : 'Bids are still sealed. Breakdowns reveal when the owner closes bidding.'}
        </span>
      </Notice>

      <div className="grid lg:grid-cols-2 gap-4">
        {qs.map(q => {
          const mats = q.lines.reduce((s, l) => s + l.total, 0)
          const sealed = q.sealed
          return (
            <div key={q.id} className="card-p">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 truncate">{orgName(q.contractorOrgId)}</div>
                  <div className="text-xs text-slate-500">
                    Submitted {fmtDateTime(q.submittedAt)} · {sealed ? 'sealed' : <span className="text-emerald-600">opened</span>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-bold text-slate-900">{sealed ? 'Sealed' : money(q.total)}</div>
                  <div className="text-[11px] text-slate-500">{q.lines.length} lines</div>
                </div>
              </div>

              {!sealed && (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 text-xs">
                    <Cell label="Materials" value={money(mats)} />
                    <Cell label="Labour" value={money(q.labour)} />
                    <Cell label="Overheads" value={money(q.overhead)} />
                    <Cell label="Contingency" value={money(q.contingency)} />
                  </div>
                  <details className="mt-3">
                    <summary className="text-xs text-amber-700 cursor-pointer">View line items</summary>
                    <div className="mt-2 max-h-56 overflow-y-auto border border-slate-100 rounded-md">
                      <table className="w-full text-xs">
                        <tbody>
                          {q.lines.map(l => (
                            <tr key={l.boqItemId} className="border-b border-slate-100 last:border-0">
                              <td className="px-2 py-1.5 text-slate-600">{l.quantity.toLocaleString()} × {money(l.unitPrice)}</td>
                              <td className="px-2 py-1.5 text-right font-medium whitespace-nowrap">{money(l.total)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </details>
                </>
              )}
            </div>
          )
        })}
      </div>

      {qs.length === 0 && (
        <div className="card-p text-sm text-slate-500">
          No quotes for this project yet. Contractors build them from the <Link to={`/boq/${p.id}`} className="link">bill of quantities</Link>.
        </div>
      )}
    </div>
  )
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 p-2 rounded">
      <div className="text-slate-500">{label}</div>
      <div className="font-medium text-slate-900 mt-0.5">{value}</div>
    </div>
  )
}
