import { useApp } from '../lib/store'
import { money, fmtDate } from '../lib/format'
import { useState } from 'react'
import { Search } from 'lucide-react'

export default function Catalog() {
  const { catalog, organisations } = useApp()
  const [q, setQ] = useState('')
  const [supplier, setSupplier] = useState('all')
  const [cat, setCat] = useState('all')

  const suppliers = organisations.filter(o => o.type === 'supplier')
  const cats = Array.from(new Set(catalog.map(c => c.category)))
  const filtered = catalog.filter(c => {
    if (supplier !== 'all' && c.supplierOrgId !== supplier) return false
    if (cat !== 'all' && c.category !== cat) return false
    if (q && !c.name.toLowerCase().includes(q.toLowerCase()) && !c.code.toLowerCase().includes(q.toLowerCase())) return false
    return true
  })

  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Supplier Price Catalog</h1>
        <p className="text-slate-600 text-sm">Standardised item names, units, prices and validity dates so quotes are comparable.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search items..." className="pl-9 pr-3 py-2 border border-slate-300 rounded-md text-sm w-64" />
        </div>
        <select value={supplier} onChange={e => setSupplier(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-md text-sm">
          <option value="all">All suppliers</option>
          {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={cat} onChange={e => setCat(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-md text-sm">
          <option value="all">All categories</option>
          {cats.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">Code</th>
              <th className="text-left px-4 py-3">Item</th>
              <th className="text-left px-4 py-3">Category</th>
              <th className="text-left px-4 py-3">Supplier</th>
              <th className="text-left px-4 py-3">Unit</th>
              <th className="text-right px-4 py-3">Price</th>
              <th className="text-left px-4 py-3">Valid to</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 80).map(c => (
              <tr key={c.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-2 font-mono text-xs">{c.code}</td>
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2 text-xs">{c.category}</td>
                <td className="px-4 py-2 text-xs">{orgName(c.supplierOrgId)}</td>
                <td className="px-4 py-2 text-xs">{c.unit}</td>
                <td className="px-4 py-2 text-right">{money(c.price)}</td>
                <td className="px-4 py-2 text-xs">{fmtDate(c.validityTo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-2 text-xs text-slate-400">Showing {Math.min(80, filtered.length)} of {filtered.length} items.</div>
      </div>
    </div>
  )
}
