import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store'
import {
  Bell, LogOut, ChevronDown, Menu, X, LayoutDashboard, FolderKanban,
  Building2, Boxes, ScrollText, Settings, ShieldCheck,
} from 'lucide-react'
import { useEffect, useState } from 'react'

type NavItem = {
  to: string
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  roles: string[]
}

const nav: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['owner','architect','supplier','contractor','evaluator','admin'] },
  { to: '/projects', label: 'Projects & Tenders', icon: FolderKanban, roles: ['owner','architect','supplier','contractor','evaluator','admin'] },
  { to: '/suppliers', label: 'Organisations', icon: Building2, roles: ['admin','owner','evaluator'] },
  { to: '/catalog', label: 'Supplier Catalog', icon: Boxes, roles: ['supplier','contractor','owner','architect','admin'] },
  { to: '/audit', label: 'Audit Trail', icon: ScrollText, roles: ['owner','evaluator','admin'] },
  { to: '/notifications', label: 'Notifications', icon: Bell, roles: ['owner','architect','supplier','contractor','evaluator','admin'] },
  { to: '/admin', label: 'Administration', icon: Settings, roles: ['admin'] },
]

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/dashboard" onClick={onClick} className="flex items-center gap-2.5">
      <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-900 shrink-0">B</div>
      <div className="min-w-0">
        <div className="font-bold text-white leading-tight truncate">Bid a Bilda</div>
        <div className="text-[11px] text-slate-400 leading-tight">Tendering platform</div>
      </div>
    </Link>
  )
}

export default function Layout() {
  const { currentUser, setCurrentUser, users, notifications } = useApp()
  const loc = useLocation()
  const navigate = useNavigate()
  const [drawer, setDrawer] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const unread = notifications.filter(n => !n.read).length
  const items = nav.filter(n => n.roles.includes(currentUser.role))
  const activeLabel = items.find(n => loc.pathname === n.to || loc.pathname.startsWith(n.to + '/'))?.label ?? 'Bid a Bilda'

  useEffect(() => { setDrawer(false); setUserMenu(false) }, [loc.pathname])

  function switchUser(u: typeof currentUser) {
    setCurrentUser(u)
    setUserMenu(false)
    navigate('/dashboard')
  }

  const navList = (onNavigate?: () => void) => (
    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      {items.map(n => {
        const active = loc.pathname === n.to || loc.pathname.startsWith(n.to + '/')
        return (
          <Link
            key={n.to}
            to={n.to}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm ${active ? 'bg-amber-500 text-slate-900 font-semibold' : 'text-slate-200 hover:bg-slate-800'}`}
          >
            <n.icon size={17} />
            <span>{n.label}</span>
          </Link>
        )
      })}
    </nav>
  )

  const userPanel = (onNavigate?: () => void) => (
    <div className="px-4 py-4 border-t border-slate-800">
      <div className="text-xs text-slate-400">Signed in as</div>
      <div className="font-semibold text-slate-100 text-sm truncate">{currentUser.name}</div>
      <div className="text-xs capitalize text-amber-400">{currentUser.role} · demo</div>
      <button
        onClick={() => { setDrawer(false); onNavigate?.(); navigate('/') }}
        className="mt-3 flex items-center gap-2 text-xs text-slate-400 hover:text-white"
      >
        <LogOut size={13} /> Back to landing
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-slate-900 text-slate-200 flex-col shrink-0 sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-slate-800"><Brand /></div>
        {navList()}
        {userPanel()}
      </aside>

      {/* Mobile drawer */}
      {drawer && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-slate-900/60" onClick={() => setDrawer(false)} />
          <aside className="relative w-[17rem] max-w-[85vw] h-full bg-slate-900 text-slate-200 flex flex-col">
            <div className="px-4 py-4 border-b border-slate-800 flex items-center justify-between">
              <Brand onClick={() => setDrawer(false)} />
              <button onClick={() => setDrawer(false)} aria-label="Close menu" className="p-2 text-slate-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            {navList(() => setDrawer(false))}
            {userPanel()}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between gap-2 px-3 sm:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-2 min-w-0">
            <button onClick={() => setDrawer(true)} aria-label="Open menu" className="lg:hidden p-2 -ml-1 rounded-md text-slate-600 hover:bg-slate-100">
              <Menu size={20} />
            </button>
            <div className="lg:hidden flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-md bg-amber-500 flex items-center justify-center font-bold text-slate-900 text-sm shrink-0">B</div>
              <span className="font-semibold text-slate-900 text-sm truncate">{activeLabel}</span>
            </div>
            <div className="hidden lg:block text-sm text-slate-500">Papua New Guinea public procurement workflow</div>
          </div>

          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <Link to="/notifications" aria-label="Notifications" className="relative p-2 rounded-md hover:bg-slate-100">
              <Bell size={18} />
              {unread > 0 && <span className="absolute top-0.5 right-0.5 min-w-4 h-4 px-1 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">{unread}</span>}
            </Link>
            <div className="relative">
              <button onClick={() => setUserMenu(!userMenu)} className="flex items-center gap-2 text-sm px-2 sm:px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">
                <span className="hidden sm:inline font-medium max-w-[10rem] truncate">{currentUser.name}</span>
                <span className="sm:hidden text-xs font-medium capitalize">{currentUser.role}</span>
                <ChevronDown size={14} />
              </button>
              {userMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserMenu(false)} />
                  <div className="absolute right-0 mt-2 w-[min(20rem,calc(100vw-1.5rem))] bg-white border border-slate-200 rounded-md shadow-lg z-20 overflow-hidden">
                    <div className="px-3 py-2 text-xs text-slate-500 border-b bg-slate-50">Switch demo user (role)</div>
                    <div className="max-h-72 overflow-y-auto">
                      {users.map(u => (
                        <button key={u.id} onClick={() => switchUser(u)} className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-50 ${u.id === currentUser.id ? 'bg-amber-50' : ''}`}>
                          <div className="font-medium">{u.name}</div>
                          <div className="text-xs text-slate-500 capitalize">{u.role} · {u.email}</div>
                        </button>
                      ))}
                    </div>
                    <button onClick={() => { setUserMenu(false); navigate('/') }} className="w-full text-left px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50 border-t flex items-center gap-2">
                      <LogOut size={14} /> Back to landing
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
        <footer className="px-4 sm:px-6 py-3 text-[11px] text-slate-400 flex items-center gap-1.5 border-t border-slate-200 bg-white">
          <ShieldCheck size={12} /> Demo environment · sample PNG procurement data · changes are saved in this browser
        </footer>
      </div>
    </div>
  )
}
