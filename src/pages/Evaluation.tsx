import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money } from '../lib/format'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function Evaluation() {
  const { id } = useParams()
  const { projects, bids, evaluation, organisations, quotes } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="p-6">Project not found.</div>
  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)
  const ev = evaluation && evaluation.projectId === id ? evaluation : null
  const compliant = bids.filter(b => b.projectId === id && b.status !== 'rejected')

  const chartData = compliant.map(b => ({
    name: orgName(b.contractorOrgId).split(' ')[0],
    technical: b.technicalScore ?? 0,
    price: b.priceScore ?? 0,
    total: b.totalScore ?? 0,
  }))

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Evaluation &amp; Scoring</h1>
        <p className="text-slate-600 text-sm">{p.name} · {p.code} · side-by-side comparison with weighted technical and price scoring.</p>
      </div>
      {ev && (
        <div className="bg-white rounded-lg border border-slate-200 p-4 text-sm">
          Weights: <span className="font-medium">{ev.techWeight}% technical</span> · <span className="font-medium">{ev.priceWeight}% price</span> · evaluated {ev.evaluatedAt.slice(0,10)}.
        </div>
      )}
      <div className="bg-white rounded-lg border border-slate-200 p-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis domain={[0,100]} />
            <Tooltip />
            <Legend />
            <Bar dataKey="technical" fill="#f59e0b" name="Technical" />
            <Bar dataKey="price" fill="#3b82f6" name="Price" />
            <Bar dataKey="total" fill="#10b981" name="Total" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">Rank</th>
              <th className="text-left px-4 py-3">Contractor</th>
              <th className="text-right px-4 py-3">Bid amount</th>
              <th className="text-right px-4 py-3">Technical (60%)</th>
              <th className="text-right px-4 py-3">Price (40%)</th>
              <th className="text-right px-4 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {compliant.sort((a,b) => (a.rank ?? 99) - (b.rank ?? 99)).map(b => {
              const q = quoteFor(b.quoteId)
              return (
                <tr key={b.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-bold">{b.rank}</td>
                  <td className="px-4 py-3">{orgName(b.contractorOrgId)}</td>
                  <td className="px-4 py-3 text-right">{money(q?.total ?? 0)}</td>
                  <td className="px-4 py-3 text-right">{b.technicalScore}</td>
                  <td className="px-4 py-3 text-right">{b.priceScore}</td>
                  <td className="px-4 py-3 text-right font-bold">{b.totalScore?.toFixed(1)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
