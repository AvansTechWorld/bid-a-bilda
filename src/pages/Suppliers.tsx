import { useApp } from '../lib/store'
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'

export default function Suppliers() {
  const { organisations } = useApp()
  const typeLabel: Record<string, string> = { owner: 'Procuring entity', supplier: 'Hardware supplier', contractor: 'Contractor', architect: 'Architect firm', evaluator: 'Screening authority', admin: 'Platform' }

  return (
    <div className="page">
      <div>
        <h1 className="page-title">Organisations & Verification</h1>
        <p className="page-sub">Registered organisations with verification, tax clearance, financial standing and debt flags.</p>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {organisations.map(o => (
          <div key={o.id} className="card-p">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-semibold text-slate-900 text-sm sm:text-base">{o.name}</div>
                <div className="text-xs text-slate-500">{typeLabel[o.type]} · {o.province}</div>
              </div>
              {o.verified ? <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> : <XCircle size={18} className="text-red-500 shrink-0" />}
            </div>
            <div className="mt-3 space-y-1 text-xs">
              <Row label="Registration" value={o.registrationNo} />
              <Row label="Tax clearance" value={o.taxClearance ? `Valid to ${o.taxClearanceExpiry}` : 'Expired/missing'} ok={o.taxClearance} />
              <Row label="Financials" value={o.financialStatements ? 'Lodged (3 yrs)' : 'Missing'} ok={o.financialStatements} />
              <Row label="Debt flag" value={o.debtFlag ? 'Flagged' : 'Clear'} ok={!o.debtFlag} />
              <Row label="Local content" value={`${o.localContentPercent}%`} />
              <Row label="Verified" value={o.verifiedAt?.slice(0, 10) ?? 'Pending'} />
            </div>
            {o.debtFlag && (
              <div className="mt-3 flex items-start gap-2 text-xs text-red-700 bg-red-50 p-2 rounded">
                <AlertTriangle size={14} className="mt-0.5 shrink-0" /> {o.debtNote}
              </div>
            )}
            <div className="mt-3 text-[11px] text-slate-500">{o.contact} · {o.phone}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Row({ label, value, ok }: { label: string; value: string; ok?: boolean }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-slate-500">{label}</span>
      <span className={`font-medium text-right ${ok === false ? 'text-red-600' : ok === true ? 'text-emerald-600' : 'text-slate-900'}`}>{value}</span>
    </div>
  )
}
