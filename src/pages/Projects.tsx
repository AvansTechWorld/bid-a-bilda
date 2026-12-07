import { useApp } from '../lib/store'
import { Link } from 'react-router-dom'
import { money, statusColor, statusLabel, fmtDate } from '../lib/format'
import { Plus, Search } from 'lucide-react'
import { useState } from 'react'

export default function Projects() {
  const { projects, organisations, currentUser } = useApp()
  const [q, setQ] = useState('')
  const filtered = projects.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.code.toLowerCase().includes(q.toLowerCase()))
  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects & Tenders</h1>
          <p className="text-slate-600 text-sm">All procurement projects and their tender status.</p>
        </div>
        {currentUser.role === 'owner' && (
          <button className="bg-amber-500 text-slate-900 font-semibold px-4 py-2 rounded-md hover:bg-amber-400 flex items-center gap-2 text-sm">
            <Plus size={16} /> New project
          </button>
        )}
      </div>
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search projects..." className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-md text-sm" />
      </div>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">Code</th>
              <th className="text-left px-4 py-3">Project</th>
              <th className="text-left px-4 py-3">Owner</th>
              <th className="text-left px-4 py-3">Location</th>
              <th className="text-right px-4 py-3">Budget cap</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Closes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs">{p.code}</td>
                <td className="px-4 py-3">
                  <Link to={`/projects/${p.id}`} className="font-medium text-amber-700 hover:underline">{p.name}</Link>
                  <div className="text-xs text-slate-500">{p.category}</div>
                </td>
                <td className="px-4 py-3 text-xs">{orgName(p.ownerOrgId)}</td>
                <td className="px-4 py-3 text-xs">{p.location}</td>
                <td className="px-4 py-3 text-right">{money(p.budgetCap)}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${statusColor(p.status)}`}>{statusLabel(p.status)}</span></td>
                <td className="px-4 py-3 text-xs">{p.biddingClosesAt ? fmtDate(p.biddingClosesAt) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
