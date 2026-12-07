import { useApp } from '../lib/store'
import { fmtDateTime } from '../lib/format'

export default function Audit() {
  const { audit } = useApp()
  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Audit Trail</h1>
        <p className="text-slate-600 text-sm">Immutable action log: who did what and when.</p>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">When</th>
              <th className="text-left px-4 py-3">Actor</th>
              <th className="text-left px-4 py-3">Role</th>
              <th className="text-left px-4 py-3">Action</th>
              <th className="text-left px-4 py-3">Entity</th>
              <th className="text-left px-4 py-3">Details</th>
            </tr>
          </thead>
          <tbody>
            {audit.map(a => (
              <tr key={a.id} className="border-t border-slate-100">
                <td className="px-4 py-2 text-xs whitespace-nowrap">{fmtDateTime(a.at)}</td>
                <td className="px-4 py-2">{a.actor}</td>
                <td className="px-4 py-2 text-xs capitalize">{a.role}</td>
                <td className="px-4 py-2 font-mono text-xs">{a.action}</td>
                <td className="px-4 py-2 text-xs">{a.entity}{a.entityId ? ` · ${a.entityId}` : ''}</td>
                <td className="px-4 py-2 text-xs text-slate-600">{a.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
