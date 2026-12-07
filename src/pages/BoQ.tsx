import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money } from '../lib/format'

export default function BoQ() {
  const { id } = useParams()
  const { projects, boq, catalog } = useApp()
  const p = projects.find(x => x.id === id)
  const items = boq.filter(b => b.projectId === id)
  if (!p) return <div className="p-6">Project not found.</div>

  const catalogPrice = (ci?: string) => catalog.find(c => c.id === ci)?.price
  const total = items.reduce((s,b) => {
    const price = catalogPrice(b.catalogItemId) ?? 0
    return s + price * b.quantity
  }, 0)

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Bill of Quantities</h1>
        <p className="text-slate-600 text-sm">{p.name} · {p.code} · prepared by architect, linked to supplier catalog prices.</p>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">Code</th>
              <th className="text-left px-4 py-3">Description</th>
              <th className="text-left px-4 py-3">Unit</th>
              <th className="text-right px-4 py-3">Qty</th>
              <th className="text-right px-4 py-3">Catalog price</th>
              <th className="text-right px-4 py-3">Estimated</th>
            </tr>
          </thead>
          <tbody>
            {items.map(b => {
              const price = catalogPrice(b.catalogItemId)
              return (
                <tr key={b.id} className="border-t border-slate-100">
                  <td className="px-4 py-2 font-mono text-xs">{b.code}</td>
                  <td className="px-4 py-2">{b.description}</td>
                  <td className="px-4 py-2 text-xs">{b.unit}</td>
                  <td className="px-4 py-2 text-right">{b.quantity.toLocaleString()}</td>
                  <td className="px-4 py-2 text-right">{price ? money(price) : '—'}</td>
                  <td className="px-4 py-2 text-right">{price ? money(price * b.quantity) : '—'}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot className="bg-slate-50 font-semibold">
            <tr>
              <td colSpan={5} className="px-4 py-3 text-right">Estimated materials total</td>
              <td className="px-4 py-3 text-right">{money(total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="text-xs text-slate-400">Catalog prices shown are indicative supplier prices; contractor quotes add labour, overheads and contingency.</div>
    </div>
  )
}
