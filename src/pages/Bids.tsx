import { useParams, Link } from 'react-router-dom'
import { useApp } from '../lib/store'
import { money, fmtDateTime } from '../lib/format'
import { Lock, Unlock, Send, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import type { Bid, Quote, QuoteLine } from '../lib/types'
import { newId, nowISO, round2 } from '../lib/workflow'
import { Field, Notice } from '../components/ui'

export default function Bids() {
  const { id } = useParams()
  const {
    projects, bids, quotes, organisations, catalog, boq, currentUser,
    setQuotes, setBids, setProjects, addAudit, addNotification,
  } = useApp()
  const p = projects.find(x => x.id === id)
  if (!p) return <div className="page">Project not found.</div>
  const project = p

  const projectBids = bids.filter(b => b.projectId === id)
  const myOrg = organisations.find(o => o.id === currentUser.orgId)
  const myBid = projectBids.find(b => b.contractorOrgId === currentUser.orgId)
  const canBid = currentUser.role === 'contractor' && (project.status === 'published' || project.status === 'bidding') && !myBid
  const canManage = currentUser.role === 'owner' || currentUser.role === 'admin'
  const isOpen = project.status === 'published' || project.status === 'bidding'
  const quoteFor = (qid: string) => quotes.find(q => q.id === qid)
  const orgName = (orgId: string) => organisations.find(o => o.id === orgId)?.name ?? orgId

  const [markup, setMarkup] = useState('6')
  const [labourPct, setLabourPct] = useState('30')
  const [overheadPct, setOverheadPct] = useState('15')
  const [contingencyPct, setContingencyPct] = useState('7')
  const [submitted, setSubmitted] = useState(false)

  const projectBoq = boq.filter(b => b.projectId === project.id)
  const pricedLines = projectBoq.map(b => {
    const code = b.catalogItemId?.split('-').pop()
    const options = catalog.filter(c => c.code === code)
    const base = options.length ? Math.min(...options.map(o => o.price)) : 100
    const unitPrice = round2(base * (1 + Number(markup || 0) / 100))
    return { boqItemId: b.id, unitPrice, quantity: b.quantity, total: round2(unitPrice * b.quantity), catalogItemId: b.catalogItemId }
  })
  const materials = round2(pricedLines.reduce((s, l) => s + l.total, 0))
  const previewTotal = round2(materials * (1 + (Number(labourPct) + Number(overheadPct) + Number(contingencyPct)) / 100))

  function submitBid() {
    if (!myOrg || !canBid) return
    const at = nowISO()
    const markupNumber = Number(markup) || 0
    const lines: QuoteLine[] = projectBoq.map(b => {
      const code = b.catalogItemId?.split('-').pop()
      const options = catalog.filter(c => c.code === code)
      const base = options.length ? Math.min(...options.map(o => o.price)) : 100
      const unitPrice = round2(base * (1 + markupNumber / 100))
      return { boqItemId: b.id, unitPrice, quantity: b.quantity, total: round2(unitPrice * b.quantity), catalogItemId: b.catalogItemId }
    })
    const mats = round2(lines.reduce((s, l) => s + l.total, 0))
    const quote: Quote = {
      id: newId('q'),
      projectId: project.id,
      contractorOrgId: myOrg.id,
      lines,
      labour: round2(mats * Number(labourPct) / 100),
      overhead: round2(mats * Number(overheadPct) / 100),
      contingency: round2(mats * Number(contingencyPct) / 100),
      total: round2(mats * (1 + (Number(labourPct) + Number(overheadPct) + Number(contingencyPct)) / 100)),
      submittedAt: at,
      sealed: true,
    }
    const bid: Bid = {
      id: newId('bid'),
      projectId: project.id,
      contractorOrgId: myOrg.id,
      quoteId: quote.id,
      submittedAt: at,
      status: 'submitted',
    }
    setQuotes(prev => [...prev, quote])
    setBids(prev => [...prev, bid])
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'SUBMIT_BID', entity: 'Bid', entityId: bid.id, details: `Submitted sealed bid for ${project.code} (${money(quote.total)}).` })
    addNotification({ toOrgId: project.ownerOrgId, channel: 'email', title: 'Bid received', body: `${myOrg.name} submitted a sealed bid for ${project.name}.` })
    setSubmitted(true)
  }

  function closeBidding() {
    const at = nowISO()
    setProjects(prev => prev.map(x => x.id === project.id ? { ...x, status: 'closed', openedAt: at } : x))
    setBids(prev => prev.map(b => b.projectId === project.id ? { ...b, openedAt: at, status: 'opened' } : b))
    addAudit({ actor: currentUser.name, role: currentUser.role, action: 'CLOSE_BIDDING', entity: 'Project', entityId: project.id, details: `Closed bidding with ${projectBids.length} bid(s) received.` })
    addAudit({ actor: 'system', role: 'admin', action: 'OPEN_BIDS', entity: 'Project', entityId: project.id, details: 'Opened all sealed bids simultaneously.' })
    addNotification({ toOrgId: project.ownerOrgId, channel: 'email', title: 'Bids opened', body: `${projectBids.length} sealed bid(s) were opened for ${project.name}.` })
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="page-title">Sealed Bids</h1>
          <p className="page-sub">{project.name} · {project.code}</p>
        </div>
        <span className="chip bg-slate-100 text-slate-700">{project.status === 'bidding' || project.status === 'published' ? 'Bidding open' : project.status}</span>
      </div>

      <Notice tone="info">
        <span className="inline-flex items-start gap-2"><Lock size={14} className="mt-0.5 shrink-0" /> Bid amounts stay sealed until the owner closes bidding. The system then opens every bid at the same timestamp and writes it to the audit trail.</span>
      </Notice>

      {canManage && isOpen && projectBids.length > 0 && (
        <div className="card-p flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-medium text-slate-900 text-sm">Ready to open?</div>
            <div className="text-xs text-slate-500">{projectBids.length} sealed bid(s) will be revealed together and the tender moves to screening.</div>
          </div>
          <button onClick={closeBidding} className="btn btn-dark w-full sm:w-auto"><Unlock size={15} /> Close bidding & open</button>
        </div>
      )}

      {canBid && !submitted && (
        <div className="card-p">
          <h2 className="section-title flex items-center gap-2"><Send size={16} /> Submit a sealed bid as {myOrg?.name}</h2>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            Built from the architect's bill of quantities and current supplier catalog prices ({projectBoq.length} line items). Documents on file: tax clearance, audited statements, IPA registration.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Field label="Material markup %"><input value={markup} onChange={e => setMarkup(e.target.value.replace(/[^\d.]/g, ''))} inputMode="decimal" className="input" /></Field>
            <Field label="Labour %"><input value={labourPct} onChange={e => setLabourPct(e.target.value.replace(/[^\d.]/g, ''))} inputMode="decimal" className="input" /></Field>
            <Field label="Overheads %"><input value={overheadPct} onChange={e => setOverheadPct(e.target.value.replace(/[^\d.]/g, ''))} inputMode="decimal" className="input" /></Field>
            <Field label="Contingency %"><input value={contingencyPct} onChange={e => setContingencyPct(e.target.value.replace(/[^\d.]/g, ''))} inputMode="decimal" className="input" /></Field>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100">
            <div className="text-sm">
              <span className="text-slate-500">Indicative bid total </span>
              <span className="font-bold text-slate-900">{money(previewTotal)}</span>
              <div className="text-[11px] text-slate-500">Final amount stays sealed until opening.</div>
            </div>
            <button onClick={submitBid} className="btn btn-primary w-full sm:w-auto"><Send size={15} /> Submit sealed bid</button>
          </div>
        </div>
      )}

      {(submitted || (myBid && isOpen)) && (
        <Notice tone="success">
          <span className="inline-flex items-center gap-2"><CheckCircle2 size={14} /> Your sealed bid for {project.name} is lodged. It will be opened with all other bids when bidding closes.</span>
        </Notice>
      )}

      {!isOpen && project.status !== 'published' && project.status !== 'bidding' && (
        <div className="card-p text-sm text-slate-600 flex items-center gap-2">
          <ShieldCheck size={15} className="text-emerald-600" /> Bidding is closed. Amounts are visible to the evaluation committee and audit.
        </div>
      )}

      <div className="space-y-3">
        {projectBids.map(b => {
          const q = quoteFor(b.quoteId)
          const revealed = Boolean(b.openedAt)
          return (
            <div key={b.id} className="card-p">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 truncate">{orgName(b.contractorOrgId)}</div>
                  <div className="text-xs text-slate-500 mt-0.5">Submitted {fmtDateTime(b.submittedAt)}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {revealed
                      ? <span className="inline-flex items-center gap-1 text-emerald-600"><Unlock size={11} /> opened {fmtDateTime(b.openedAt!)}</span>
                      : <span className="inline-flex items-center gap-1"><Lock size={11} /> sealed</span>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-bold text-slate-900">{revealed ? money(q?.total ?? 0) : 'Sealed'}</div>
                  <span className={`chip ${b.status === 'rejected' ? 'bg-red-100 text-red-700' : b.status === 'awarded' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>{b.status}</span>
                </div>
              </div>
              {b.notes && <div className="mt-2 text-xs text-red-600">{b.notes}</div>}
            </div>
          )
        })}
      </div>

      {projectBids.length === 0 && <div className="card-p text-sm text-slate-500">No bids yet.</div>}

      <div className="text-xs text-slate-400">
        {canBid ? 'Your bid will appear as sealed to the owner until bidding closes.' : `Only contractors can submit bids here. ${isOpen ? 'Bidding is open.' : ''}`}
      </div>

      {project.status === 'closed' && (
        <Link to={`/compliance/${project.id}`} className="btn btn-primary w-full sm:w-auto">Continue to compliance screening <Unlock size={15} /></Link>
      )}
    </div>
  )
}
