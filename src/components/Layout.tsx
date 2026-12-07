import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store'
import { Bell, LogOut, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const nav = [
  { to: '/dashboard', label: 'Dashboard', roles: ['owner','architect','supplier','contractor','evaluator','admin'] },
  { to: '/projects', label: 'Projects & Tenders', roles: ['owner','architect','evaluator','admin'] },
  { to: '/suppliers', label: 'Organisations', roles: ['admin','owner','evaluator'] },
  { to: '/catalog', label: 'Supplier Catalog', roles: ['supplier','contractor','owner','architect','admin'] },
  { to: '/admin', label: 'Administration', roles: ['admin'] },
  { to: '/audit', label: 'Audit Trail', roles: ['owner','evaluator','admin'] },
  { to: '/notifications', label: 'Notifications', roles: ['owner','architect','supplier','contractor','evaluator','admin'] },
]

export default function Layout() {
  const { currentUser, setCurrentUser, users, notifications } = useApp()
  const loc = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const unread = notifications.filter(n => !n.read).length
  const items = nav.filter(n => n.roles.includes(currentUser.role))

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col">
        <div className="px-5 py-5 border-b border-slate-800">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-900">B</div>
            <div>
              <div className="font-bold text-white leading-tight">Bid a Bilda</div>
              <div className="text-xs text-slate-400">Tendering platform</div>
            </div>
          </Link>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {items.map(n => {
            const active = loc.pathname === n.to || loc.pathname.startsWith(n.to + '/')
            return (
              <Link key={n.to} to={n.to} className={`block px-3 py-2 rounded-md text-sm ${active ? 'bg-amber-500 text-slate-900 font-semibold' : 'hover:bg-slate-800'}`}>
                {n.label}
              </Link>
            )
          })}
        </nav>
        <div className="px-4 py-4 border-t border-slate-800 text-xs text-slate-400">
          <div className="font-semibold text-slate-200">{currentUser.name}</div>
          <div className="capitalize">{currentUser.role}</div>
          <div className="text-slate-500 mt-1">{currentUser.email}</div>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="text-sm text-slate-500">Papua New Guinea public procurement workflow</div>
          <div className="flex items-center gap-3">
            <Link to="/notifications" className="relative p-2 rounded-md hover:bg-slate-100">
              <Bell size={18} />
              {unread > 0 && <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">{unread}</span>}
            </Link>
            <div className="relative">
              <button onClick={() => setOpen(!open)} className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
                <span className="font-medium">{currentUser.name}</span>
                <ChevronDown size={14} />
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-md shadow-lg z-20">
                  <div className="px-3 py-2 text-xs text-slate-500 border-b">Switch demo user (role)</div>
                  {users.map(u => (
                    <button key={u.id} onClick={() => { setCurrentUser(u); setOpen(false); navigate('/dashboard') }} className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 ${u.id === currentUser.id ? 'bg-amber-50' : ''}`}>
                      <div className="font-medium">{u.name}</div>
                      <div className="text-xs text-slate-500 capitalize">{u.role} · {u.email}</div>
                    </button>
                  ))}
                  <button onClick={() => { setOpen(false); navigate('/') }} className="w-full text-left px-3 py-2 text-sm text-slate-500 hover:bg-slate-50 border-t flex items-center gap-2">
                    <LogOut size={14} /> Back to landing
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
