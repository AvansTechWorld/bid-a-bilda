import { useApp } from '../lib/store'
import { fmtDateTime } from '../lib/format'
import { useState } from 'react'
import { Search } from 'lucide-react'

export default function Audit() {
  const { audit } = useApp()
  const [q, setQ] = useState('')
  const term = q.toLowerCase()
  const rows = audit.filter(a =>
    !term || a.action.toLowerCase().includes(term) || a.actor.toLowerCase().includes(term) || a.details.toLowerCase().includes(term),
  )

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Audit Trail</h1>
        <p className="page-sub">Every action taken in this demo, newest first.</p>
      </div>

      <div className="relative w-full sm:max-w-xs">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search actions or actors..." className="input pl-9" />
      </div>

      <div className="card hidden md:block overflow-hidden">
        <div className="table-wrap">
          <table className="table min-w-[820px]">
            <thead>
              <tr><th className="th">When</th><th className="th">Actor</th><th className="th">Role</th><th className="th">Action</th><th className="th">Entity</th><th className="th">Details</th></tr>
            </thead>
            <tbody>
              {rows.map(a => (
                <tr key={a.id} className="tr">
                  <td className="td text-xs whitespace-nowrap">{fmtDateTime(a.at)}</td>
                  <td className="td whitespace-nowrap">{a.actor}</td>
                  <td className="td text-xs capitalize">{a.role}</td>
                  <td className="td font-mono text-xs whitespace-nowrap">{a.action}</td>
                  <td className="td text-xs">{a.entity}{a.entityId ? ` · ${a.entityId}` : ''}</td>
                  <td className="td text-xs text-slate-600">{a.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-2">
        {rows.map(a => (
          <div key={a.id} className="card p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-amber-700">{a.action}</span>
              <span className="text-[10px] text-slate-400 whitespace-nowrap">{fmtDateTime(a.at)}</span>
            </div>
            <div className="text-sm text-slate-800 mt-1">{a.details}</div>
            <div className="text-[11px] text-slate-500 mt-1">{a.actor} · {a.role}</div>
          </div>
        ))}
      </div>

      {rows.length === 0 && <div className="card-p text-sm text-slate-500">No entries match that search.</div>}
    </div>
  )
}
