import { useApp } from '../lib/store'
import { CheckCircle2, XCircle } from 'lucide-react'

export default function Admin() {
  const { organisations, rules, setRules, currentUser } = useApp()
  if (currentUser.role !== 'admin') {
    return <div className="p-6 text-slate-500">Administrator access required.</div>
  }
  function toggle(id: string) {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r))
  }
  const verified = organisations.filter(o => o.verified).length

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Administration</h1>
        <p className="text-slate-600 text-sm">Verify organisations, manage users, rules and audit logs.</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-slate-200 p-4"><div className="text-xs text-slate-500">Organisations</div><div className="text-2xl font-bold">{organisations.length}</div></div>
        <div className="bg-white rounded-lg border border-slate-200 p-4"><div className="text-xs text-slate-500">Verified</div><div className="text-2xl font-bold text-emerald-600">{verified}</div></div>
        <div className="bg-white rounded-lg border border-slate-200 p-4"><div className="text-xs text-slate-500">Active rules</div><div className="text-2xl font-bold">{rules.filter(r=>r.enabled).length}/{rules.length}</div></div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900 mb-3">Compliance rules (configurable)</h2>
        <div className="space-y-2">
          {rules.map(r => (
            <div key={r.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-md">
              <div>
                <div className="font-medium text-sm text-slate-900">{r.name}</div>
                <div className="text-xs text-slate-500">{r.description} · {r.category}{r.threshold ? ` · threshold ${r.threshold}` : ''}</div>
              </div>
              <button onClick={() => toggle(r.id)} className={`text-xs px-3 py-1 rounded-full ${r.enabled ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                {r.enabled ? <span className="inline-flex items-center gap-1"><CheckCircle2 size={12} /> enabled</span> : <span className="inline-flex items-center gap-1"><XCircle size={12} /> disabled</span>}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <h2 className="font-semibold text-slate-900 mb-3">Organisation verification</h2>
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr><th className="text-left px-3 py-2">Organisation</th><th className="text-left px-3 py-2">Type</th><th className="text-left px-3 py-2">Tax</th><th className="text-left px-3 py-2">Financials</th><th className="text-left px-3 py-2">Debt</th><th className="text-left px-3 py-2">Verified</th></tr>
          </thead>
          <tbody>
            {organisations.map(o => (
              <tr key={o.id} className="border-t border-slate-100">
                <td className="px-3 py-2">{o.name}</td>
                <td className="px-3 py-2 text-xs capitalize">{o.type}</td>
                <td className="px-3 py-2 text-xs">{o.taxClearance ? 'OK' : 'Expired'}</td>
                <td className="px-3 py-2 text-xs">{o.financialStatements ? 'OK' : 'Missing'}</td>
                <td className="px-3 py-2 text-xs">{o.debtFlag ? 'FLAGGED' : 'Clear'}</td>
                <td className="px-3 py-2 text-xs">{o.verified ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
