import { useApp } from '../lib/store'
import { CheckCircle2, XCircle, RotateCcw, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Modal, Notice } from '../components/ui'

export default function Admin() {
  const { organisations, rules, setRules, currentUser, setOrganisations, addAudit, resetDemo } = useApp()
  const [confirmReset, setConfirmReset] = useState(false)
  if (currentUser.role !== 'admin') {
    return <div className="page text-slate-500">Administrator access required. Switch to the Platform Administrator from the user menu.</div>
  }

  function toggleRule(id: string) {
    const rule = rules.find(r => r.id === id)
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r))
    if (rule) addAudit({ actor: currentUser.name, role: 'admin', action: 'UPDATE_RULES', entity: 'Rule', entityId: id, details: `${rule.enabled ? 'Disabled' : 'Enabled'} rule: ${rule.name}.` })
  }

  function toggleVerified(orgId: string) {
    const org = organisations.find(o => o.id === orgId)
    if (!org) return
    setOrganisations(prev => prev.map(o => o.id === orgId ? { ...o, verified: !o.verified } : o))
    addAudit({ actor: currentUser.name, role: 'admin', action: 'VERIFY_ORG', entity: 'Organisation', entityId: orgId, details: `${org.verified ? 'Suspended' : 'Verified'} ${org.name}.` })
  }

  const verified = organisations.filter(o => o.verified).length

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="page-title">Administration</h1>
          <p className="page-sub">Compliance rules, organisation verification and demo data.</p>
        </div>
        <button onClick={() => setConfirmReset(true)} className="btn btn-ghost"><RotateCcw size={15} /> Reset demo data</button>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <div className="card p-3.5"><div className="text-[11px] sm:text-xs text-slate-500">Organisations</div><div className="text-xl sm:text-2xl font-bold">{organisations.length}</div></div>
        <div className="card p-3.5"><div className="text-[11px] sm:text-xs text-slate-500">Verified</div><div className="text-xl sm:text-2xl font-bold text-emerald-600">{verified}</div></div>
        <div className="card p-3.5"><div className="text-[11px] sm:text-xs text-slate-500">Rules on</div><div className="text-xl sm:text-2xl font-bold">{rules.filter(r => r.enabled).length}/{rules.length}</div></div>
      </div>

      <Notice tone="info">
        <span className="inline-flex items-start gap-2"><ShieldCheck size={14} className="mt-0.5 shrink-0" /> Rule changes apply the next time screening runs on a tender.</span>
      </Notice>

      <div className="card-p">
        <h2 className="section-title mb-3">Compliance rules</h2>
        <div className="space-y-2">
          {rules.map(r => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 p-3 border border-slate-100 rounded-md">
              <div className="min-w-0">
                <div className="font-medium text-sm text-slate-900">{r.name}</div>
                <div className="text-[11px] text-slate-500">{r.description} · {r.category}{r.threshold ? ` · threshold ${r.threshold}` : ''}</div>
              </div>
              <button onClick={() => toggleRule(r.id)} aria-pressed={r.enabled} className={`chip px-3 py-1.5 ${r.enabled ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                {r.enabled ? <><CheckCircle2 size={12} /> enabled</> : <><XCircle size={12} /> disabled</>}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-4 sm:px-5 py-4">
          <h2 className="section-title">Organisation verification</h2>
          <p className="text-xs text-slate-500 mt-0.5">Unverified organisations fail the documents check at screening.</p>
        </div>
        <div className="table-wrap">
          <table className="table min-w-[720px]">
            <thead>
              <tr><th className="th">Organisation</th><th className="th">Type</th><th className="th">Tax</th><th className="th">Financials</th><th className="th">Debt</th><th className="th">Verified</th><th className="th"></th></tr>
            </thead>
            <tbody>
              {organisations.map(o => (
                <tr key={o.id} className="tr">
                  <td className="td">{o.name}</td>
                  <td className="td text-xs capitalize">{o.type}</td>
                  <td className={`td text-xs ${o.taxClearance ? '' : 'text-red-600'}`}>{o.taxClearance ? 'OK' : 'Expired'}</td>
                  <td className={`td text-xs ${o.financialStatements ? '' : 'text-red-600'}`}>{o.financialStatements ? 'OK' : 'Missing'}</td>
                  <td className={`td text-xs ${o.debtFlag ? 'text-red-600 font-medium' : ''}`}>{o.debtFlag ? 'FLAGGED' : 'Clear'}</td>
                  <td className="td text-xs">{o.verified ? 'Yes' : 'No'}</td>
                  <td className="td text-right">
                    <button onClick={() => toggleVerified(o.id)} className="text-xs link whitespace-nowrap">{o.verified ? 'Suspend' : 'Verify'}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset demo data?"
        description="Restores the original projects, bids, awards and audit trail."
        footer={
          <>
            <button onClick={() => setConfirmReset(false)} className="btn btn-ghost w-full sm:w-auto">Cancel</button>
            <button onClick={resetDemo} className="btn btn-primary w-full sm:w-auto">Reset everything</button>
          </>
        }
      >
        <p className="text-sm text-slate-600">Any projects, bids or awards you created in this browser will be discarded. This is the fastest way to hand a clean demo to the next viewer.</p>
      </Modal>
    </div>
  )
}
