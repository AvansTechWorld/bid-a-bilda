import { useParams } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money } from '../lib/format'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { newId } from '../lib/workflow'
import { Field, Modal } from '../components/ui'

export default function BoQ() {
  const { id } = useParams()
  const { projects, boq, catalog, currentUser, setBoq, addAudit } = useApp()
  const p = projects.find(x => x.id === id)
  const items = boq.filter(b => b.projectId === id)
  const [open, setOpen] = useState(false)
  const [catalogId, setCatalogId] = useState('')
  const [qty, setQty] = useState('1')
  const canEdit = currentUser.role === 'architect' || currentUser.role === 'admin' || currentUser.role === 'owner'

  if (!p) return <div className="page">Project not found.</div>

  const priceFor = (ci?: string) => ci ? catalog.find(c => c.id === ci)?.price : undefined
  const total = items.reduce((s, b) => s + (priceFor(b.catalogItemId) ?? 0) * b.quantity, 0)
  const chosen = catalog.find(c => c.id === catalogId)

  function addLine() {
    if (!chosen) return
    const quantity = Number(qty) || 0
    if (quantity <= 0) return
    setBoq(prev => [...prev, {
      id: newId('boq'),
      projectId: p!.id,
      code: `${items.length + 1}.0`,
      description: chosen.name,
      unit: chosen.unit,
      quantity,
      catalogItemId: chosen.id,
    }])
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'UPDATE_BOQ', entity: 'BoQ', entityId: p!.id, details: `Added ${quantity} ${chosen.unit} of ${chosen.name}.` })
    setOpen(false)
    setCatalogId('')
    setQty('1')
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="page-title">Bill of Quantities</h1>
          <p className="page-sub">{p.name} · {p.code} · prepared by the architect, priced from the supplier catalog.</p>
        </div>
        {canEdit && <button onClick={() => setOpen(true)} className="btn btn-primary"><Plus size={15} /> Add catalog line</button>}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="card p-4">
          <div className="text-xs text-slate-500">Line items</div>
          <div className="text-xl font-bold mt-0.5">{items.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-slate-500">Estimated materials</div>
          <div className="text-xl font-bold mt-0.5">{money(total)}</div>
        </div>
        <div className="card p-4 col-span-2 sm:col-span-1">
          <div className="text-xs text-slate-500">Budget cap</div>
          <div className="text-xl font-bold mt-0.5">{money(p.budgetCap)}</div>
          <div className={`text-[11px] mt-0.5 ${total > p.budgetCap ? 'text-red-600' : 'text-emerald-600'}`}>
            {total > p.budgetCap ? 'Above cap' : `${Math.max(0, 100 - (total / p.budgetCap) * 100).toFixed(0)}% headroom`}
          </div>
        </div>
      </div>

      <div className="card hidden md:block overflow-hidden">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th className="th">Code</th><th className="th">Description</th><th className="th">Unit</th>
                <th className="th text-right">Qty</th><th className="th text-right">Catalog price</th><th className="th text-right">Estimated</th>
              </tr>
            </thead>
            <tbody>
              {items.map(b => {
                const price = priceFor(b.catalogItemId)
                return (
                  <tr key={b.id} className="tr">
                    <td className="td font-mono text-xs">{b.code}</td>
                    <td className="td">{b.description}</td>
                    <td className="td text-xs">{b.unit}</td>
                    <td className="td text-right">{b.quantity.toLocaleString()}</td>
                    <td className="td text-right">{price ? money(price) : '—'}</td>
                    <td className="td text-right">{price ? money(price * b.quantity) : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-slate-50 font-semibold">
              <tr>
                <td colSpan={5} className="px-4 py-3 text-right">Estimated materials total</td>
                <td className="px-4 py-3 text-right whitespace-nowrap">{money(total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-2">
        {items.map(b => {
          const price = priceFor(b.catalogItemId)
          return (
            <div key={b.id} className="card p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-900">{b.description}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{b.code} · {b.quantity.toLocaleString()} {b.unit}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold">{price ? money(price * b.quantity) : '—'}</div>
                  <div className="text-[11px] text-slate-500">{price ? `${money(price)}/${b.unit}` : ''}</div>
                </div>
              </div>
            </div>
          )
        })}
        <div className="card p-3 flex items-center justify-between text-sm font-semibold">
          <span>Materials total</span><span>{money(total)}</span>
        </div>
      </div>

      <div className="text-xs text-slate-400">Catalog prices are indicative supplier prices; contractor quotes add labour, overheads and contingency.</div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add catalog line"
        description="Linked items price the BoQ and every contractor quote automatically."
        footer={
          <>
            <button onClick={() => setOpen(false)} className="btn btn-ghost w-full sm:w-auto">Cancel</button>
            <button onClick={addLine} disabled={!chosen} className="btn btn-primary w-full sm:w-auto">Add line</button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="Catalog item">
            <select value={catalogId} onChange={e => setCatalogId(e.target.value)} className="input">
              <option value="">Select an item...</option>
              {Array.from(new Map(catalog.map(c => [c.code, c])).values()).map(c => (
                <option key={c.code} value={c.id}>{c.code} · {c.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Quantity" hint={chosen ? `${chosen.unit} · from ${money(chosen.price)}` : undefined}>
            <input value={qty} onChange={e => setQty(e.target.value.replace(/[^\d.]/g, ''))} inputMode="decimal" className="input" />
          </Field>
          {chosen && <div className="text-sm text-slate-600">Line value: <span className="font-semibold text-slate-900">{money(chosen.price * (Number(qty) || 0))}</span></div>}
        </div>
      </Modal>
    </div>
  )
}
