import { useApp } from '../lib/store'
import { money, statusColor, statusLabel, fmtDate } from '../lib/format'
import { Link } from 'react-router-dom'
import { FolderKanban, FileCheck, Award, Bell, ArrowRight, Clock, CheckCircle2 } from 'lucide-react'
import { Stat } from '../components/ui'

function shortMoney(n: number) {
  if (n >= 1e6) return `K ${(n / 1e6).toFixed(2)}M`
  if (n >= 1e4) return `K ${(n / 1e3).toFixed(0)}K`
  return money(n)
}

const stages = ['draft', 'published', 'bidding', 'closed', 'screened', 'scored', 'awarded'] as const

export default function Dashboard() {
  const { currentUser, projects, organisations, notifications, bids, awards } = useApp()
  const myOrg = organisations.find(o => o.id === currentUser.orgId)
  const isStaff = currentUser.role === 'owner' || currentUser.role === 'admin'
  const isEvaluator = currentUser.role === 'evaluator' || currentUser.role === 'admin'
  const isBidder = currentUser.role === 'contractor'

  const openTenders = projects.filter(p => p.status === 'published' || p.status === 'bidding')
  const myBids = bids.filter(b => b.contractorOrgId === currentUser.orgId)
  const totalBudget = projects.reduce((s, p) => s + p.budgetCap, 0)
  const unread = notifications.filter(n => !n.read && (!n.toOrgId || n.toOrgId === currentUser.orgId)).length
  const awardedValue = awards.reduce((s, a) => s + a.amount, 0)

  const tasks: { title: string; detail: string; to: string; action: string }[] = []
  for (const p of projects) {
    if (isStaff && p.status === 'draft') {
      tasks.push({ title: `Publish ${p.name}`, detail: 'Draft is complete and ready to advertise.', to: `/projects/${p.id}`, action: 'Publish' })
    }
    if (isStaff && (p.status === 'published' || p.status === 'bidding')) {
      const received = bids.filter(b => b.projectId === p.id).length
      tasks.push({ title: `Close bidding on ${p.name}`, detail: `${received} sealed bid${received === 1 ? '' : 's'} received · closes ${p.biddingClosesAt ? fmtDate(p.biddingClosesAt) : 'not set'}.`, to: `/projects/${p.id}`, action: 'Manage' })
    }
    if (isStaff && p.status === 'closed') {
      tasks.push({ title: `Screen bids for ${p.name}`, detail: 'Bids are opened; compliance rules have not run yet.', to: `/projects/${p.id}`, action: 'Screen' })
    }
    if (isEvaluator && p.status === 'screened') {
      tasks.push({ title: `Score ${p.name}`, detail: 'Compliant bids are waiting for technical scores.', to: `/evaluation/${p.id}`, action: 'Evaluate' })
    }
    if (isEvaluator && p.status === 'scored') {
      tasks.push({ title: `Award ${p.name}`, detail: 'Evaluation is final; record the award decision.', to: `/award/${p.id}`, action: 'Award' })
    }
    if (isBidder && (p.status === 'published' || p.status === 'bidding') && !myBids.some(b => b.projectId === p.id)) {
      tasks.push({ title: `Bid on ${p.name}`, detail: `${money(p.budgetCap)} cap · closes ${p.biddingClosesAt ? fmtDate(p.biddingClosesAt) : 'soon'}.`, to: `/bids/${p.id}`, action: 'Submit bid' })
    }
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="page-title">Welcome, {currentUser.name.split(' ')[0]}</h1>
          <p className="page-sub capitalize">{currentUser.role} · {myOrg?.name}</p>
        </div>
        <Link to="/projects" className="btn btn-ghost">All projects <ArrowRight size={15} /></Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Stat label="Active projects" value={projects.length} icon={FolderKanban} tone="amber" hint={`${money(totalBudget)} across all`} />
        <Stat label="Open tenders" value={openTenders.length} icon={FileCheck} tone="blue" hint="Accepting sealed bids" />
        {isBidder
          ? <Stat label="My sealed bids" value={myBids.length} icon={Clock} hint="Opened by the owner" />
          : <Stat label="Bids received" value={bids.length} icon={Clock} hint={`${bids.filter(b => b.status === 'rejected').length} screened out`} />}
        {isBidder
          ? <Stat label="Awarded value" value={shortMoney(awards.reduce((s, a) => s + (a.contractorOrgId === currentUser.orgId ? a.amount : 0), 0))} icon={Award} tone="emerald" />
          : <Stat label="Awarded value" value={shortMoney(awardedValue)} icon={Award} tone="emerald" hint={`${awards.length} award${awards.length === 1 ? '' : 's'} recorded`} />}
      </div>

      <div className="card-p">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="section-title">Tender pipeline</h2>
          <span className="text-xs text-slate-500">Draft → Award</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
          {stages.map(s => {
            const count = projects.filter(p => p.status === s).length
            return (
              <div key={s} className={`rounded-md border px-2 py-2 text-center ${count > 0 ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-slate-50'}`}>
                <div className="text-lg font-bold text-slate-900 leading-none">{count}</div>
                <div className="text-[10px] sm:text-[11px] text-slate-600 mt-1 capitalize leading-tight">{s === 'bidding' ? 'Bidding' : statusLabel(s)}</div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="card">
          <div className="flex items-center justify-between px-4 sm:px-5 pt-4">
            <h2 className="section-title">Recent projects</h2>
            <Link to="/projects" className="text-xs link">View all</Link>
          </div>
          <div className="p-3 sm:p-4 space-y-2">
            {projects.slice(0, 4).map(p => (
              <Link key={p.id} to={`/projects/${p.id}`} className="flex items-start justify-between gap-3 p-3 rounded-md hover:bg-slate-50 border border-slate-100">
                <div className="min-w-0">
                  <div className="font-medium text-sm text-slate-900 truncate">{p.name}</div>
                  <div className="text-xs text-slate-500 truncate">{p.code} · {p.location}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{money(p.budgetCap)}</div>
                </div>
                <span className={`chip ${statusColor(p.status)}`}>{statusLabel(p.status)}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between px-4 sm:px-5 pt-4">
            <h2 className="section-title">Next actions</h2>
            <Link to="/notifications" className="text-xs link flex items-center gap-1"><Bell size={12} /> {unread} unread</Link>
          </div>
          <div className="p-3 sm:p-4 space-y-2">
            {tasks.length === 0 && (
              <div className="p-4 text-sm text-slate-500 flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                Nothing waiting on you. Open a project to walk the next tender through its stages.
              </div>
            )}
            {tasks.slice(0, 5).map((t, i) => (
              <Link key={i} to={t.to} className="flex items-start justify-between gap-3 p-3 rounded-md border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50">
                <div className="min-w-0">
                  <div className="font-medium text-sm text-slate-900">{t.title}</div>
                  <div className="text-xs text-slate-500">{t.detail}</div>
                </div>
                <span className="text-xs font-medium text-amber-700 whitespace-nowrap">{t.action} →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="card-p">
        <h2 className="section-title mb-3">Quick actions</h2>
        <div className="flex flex-wrap gap-2">
          <Link to="/projects" className="btn btn-primary text-sm">{isBidder ? 'Find open tenders' : 'Open projects'}</Link>
          <Link to="/catalog" className="btn btn-ghost">Browse supplier catalog</Link>
          {(currentUser.role === 'admin' || currentUser.role === 'owner') && <Link to="/audit" className="btn btn-ghost">View audit trail</Link>}
          {currentUser.role === 'admin' && <Link to="/admin" className="btn btn-ghost">Administration</Link>}
        </div>
      </div>
    </div>
  )
}
