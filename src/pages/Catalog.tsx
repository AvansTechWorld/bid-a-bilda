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
  const shown = filtered.slice(0, 60)
  const orgName = (orgId: string) => organisations.find(o => o.id === orgId)?.name ?? orgId

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Supplier Price Catalog</h1>
        <p className="page-sub">Standardised items, units, prices and validity so contractor quotes are comparable.</p>
      </div>

      <div className="grid sm:flex sm:flex-wrap gap-2.5">
        <div className="relative sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search items..." className="input pl-9" />
        </div>
        <select value={supplier} onChange={e => setSupplier(e.target.value)} className="input sm:w-auto">
          <option value="all">All suppliers</option>
          {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={cat} onChange={e => setCat(e.target.value)} className="input sm:w-auto">
          <option value="all">All categories</option>
          {cats.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="card hidden md:block overflow-hidden">
        <div className="table-wrap">
          <table className="table min-w-[760px]">
            <thead>
              <tr>
                <th className="th">Code</th><th className="th">Item</th><th className="th">Category</th>
                <th className="th">Supplier</th><th className="th">Unit</th><th className="th text-right">Price</th><th className="th">Valid to</th>
              </tr>
            </thead>
            <tbody>
              {shown.map(c => (
                <tr key={c.id} className="tr hover:bg-slate-50">
                  <td className="td font-mono text-xs whitespace-nowrap">{c.code}</td>
                  <td className="td">{c.name}</td>
                  <td className="td text-xs">{c.category}</td>
                  <td className="td text-xs">{orgName(c.supplierOrgId)}</td>
                  <td className="td text-xs">{c.unit}</td>
                  <td className="td text-right whitespace-nowrap">{money(c.price)}</td>
                  <td className="td text-xs whitespace-nowrap">{fmtDate(c.validityTo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-2">
        {shown.map(c => (
          <div key={c.id} className="card p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900">{c.name}</div>
                <div className="text-[11px] text-slate-500">{c.code} · {c.category}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-semibold">{money(c.price)}</div>
                <div className="text-[11px] text-slate-500">per {c.unit}</div>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">{orgName(c.supplierOrgId)} · valid to {fmtDate(c.validityTo)}</div>
          </div>
        ))}
      </div>

      <div className="text-xs text-slate-400">Showing {shown.length} of {filtered.length} items.</div>
    </div>
  )
}
