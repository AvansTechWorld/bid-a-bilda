import { useApp } from '../lib/store'
import { money, statusColor, statusLabel, fmtDate } from '../lib/format'
import { Link } from 'react-router-dom'
import { FolderKanban, FileCheck, Award, Bell } from 'lucide-react'

export default function Dashboard() {
  const { currentUser, projects, organisations, notifications } = useApp()
  const myOrg = organisations.find(o => o.id === currentUser.orgId)

  const totalBudget = projects.reduce((s,p) => s + p.budgetCap, 0)
  const openTenders = projects.filter(p => p.status === 'published' || p.status === 'bidding').length
  const unread = notifications.filter(n => !n.read).length

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {currentUser.name}</h1>
        <p className="text-slate-600 text-sm">Role: <span className="capitalize font-medium">{currentUser.role}</span> · {myOrg?.name}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Kpi label="Active projects" value={projects.length.toString()} icon={FolderKanban} />
        <Kpi label="Open tenders" value={openTenders.toString()} icon={FileCheck} />
        <Kpi label="Total budget (PGK)" value={money(totalBudget).replace('PGK','').trim()} icon={Award} />
        <Kpi label="Unread notices" value={unread.toString()} icon={Bell} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Recent projects</h2>
            <Link to="/projects" className="text-xs text-amber-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {projects.slice(0,5).map(p => (
              <Link key={p.id} to={`/projects/${p.id}`} className="flex items-center justify-between p-3 rounded-md hover:bg-slate-50 border border-slate-100">
                <div>
                  <div className="font-medium text-sm text-slate-900">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.code} · {p.location}</div>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor(p.status)}`}>{statusLabel(p.status)}</span>
                  <div className="text-xs text-slate-500 mt-1">{money(p.budgetCap)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Recent notifications</h2>
            <Link to="/notifications" className="text-xs text-amber-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {notifications.slice(0,5).map(n => (
              <div key={n.id} className="p-3 rounded-md border border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm text-slate-900">{n.title}</div>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${n.read ? 'bg-slate-100 text-slate-500' : 'bg-amber-100 text-amber-700'}`}>{n.read ? 'read' : 'new'}</span>
                </div>
                <div className="text-xs text-slate-600 mt-1">{n.body}</div>
                <div className="text-[10px] text-slate-400 mt-1">{fmtDate(n.at)} · {n.channel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {currentUser.role === 'owner' && (
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900 mb-3">Quick actions</h2>
          <div className="flex flex-wrap gap-2">
            <Link to="/projects" className="text-sm bg-amber-500 text-slate-900 font-semibold px-4 py-2 rounded-md hover:bg-amber-400">New project</Link>
            <Link to="/catalog" className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50">Browse catalog</Link>
            <Link to="/audit" className="text-sm border border-slate-300 px-4 py-2 rounded-md hover:bg-slate-50">View audit trail</Link>
          </div>
        </div>
      )}
    </div>
  )
}

function Kpi({ label, value, icon: Icon }: any) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500">{label}</div>
        <Icon size={16} className="text-amber-500" />
      </div>
      <div className="text-2xl font-bold text-slate-900 mt-1">{value}</div>
    </div>
  )
}
