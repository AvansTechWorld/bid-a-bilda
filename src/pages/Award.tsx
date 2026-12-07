import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, fmtDateTime } from '../lib/format'

export default function AwardPage() {
  const { id } = useParams()
  const { projects, bids, awards, organisations, quotes } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="p-6">Project not found.</div>
  const award = awards.find(a => a.projectId === id)
  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id
  const winnerBid = award ? bids.find(b => b.id === award.bidId) : null
  const winnerQuote = winnerBid ? quotes.find(q => q.id === winnerBid.quoteId) : null

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Award &amp; Tender Pack</h1>
        <p className="text-slate-600 text-sm">{p.name} · {p.code}</p>
      </div>
      {award ? (
        <>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
            <div className="text-sm text-emerald-700 font-semibold">Awarded to</div>
            <div className="text-2xl font-bold text-emerald-900 mt-1">{orgName(award.contractorOrgId)}</div>
            <div className="text-sm text-emerald-700 mt-2">Amount: {money(award.amount)} · {fmtDateTime(award.awardedAt)}</div>
            <div className="text-sm text-emerald-700 mt-1">{award.notes}</div>
          </div>
          <div className="bg-white rounded-lg border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-900 mb-3">Tender pack</h2>
            <div className="text-sm text-slate-600">Reference: <span className="font-mono">{award.tenderPackRef}</span></div>
            <div className="text-sm text-slate-600 mt-1">Compiled PDF with index: project details, BoQ, bids, compliance results, scoring, award decision, audit trail.</div>
            <button className="mt-4 bg-slate-900 text-white text-sm px-4 py-2 rounded-md hover:bg-slate-800">Download tender pack (PDF)</button>
          </div>
          {winnerQuote && (
            <div className="bg-white rounded-lg border border-slate-200 p-5">
              <h2 className="font-semibold text-slate-900 mb-3">Winning quote breakdown</h2>
              <div className="grid grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Materials</div><div className="font-medium">{money(winnerQuote.lines.reduce((s,l)=>s+l.total,0))}</div></div>
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Labour</div><div className="font-medium">{money(winnerQuote.labour)}</div></div>
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Overheads</div><div className="font-medium">{money(winnerQuote.overhead)}</div></div>
                <div className="bg-slate-50 p-2 rounded"><div className="text-slate-500">Contingency</div><div className="font-medium">{money(winnerQuote.contingency)}</div></div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-lg border border-slate-200 p-6 text-slate-500 text-sm">No award recorded yet for this project.</div>
      )}
    </div>
  )
}
