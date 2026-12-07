import { useNavigate } from 'react-router-dom'
import { useApp } from '../lib/store'
import { Building2 } from 'lucide-react'

export default function Login() {
  const { users, setCurrentUser } = useApp()
  const navigate = useNavigate()

  function enter(u: any) {
    setCurrentUser(u)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4 sm:p-6">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-5 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-900">B</div>
          <span className="font-bold text-slate-900 text-lg">Bid a Bilda</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Sign in to the demo</h1>
        <p className="text-slate-600 text-sm mt-1">Choose a demo user to experience the platform from that role. All data is sample data.</p>
        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          {users.map(u => (
            <button key={u.id} onClick={() => enter(u)} className="text-left p-4 border border-slate-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition">
              <div className="font-semibold text-slate-900">{u.name}</div>
              <div className="text-xs text-slate-500 capitalize mt-0.5">{u.role}</div>
              <div className="text-xs text-slate-400 mt-1">{u.email}</div>
            </button>
          ))}
        </div>
        <div className="mt-6 text-xs text-slate-400 flex items-center gap-2">
          <Building2 size={12} /> Demo environment · sample data only · MFA enabled for officials
        </div>
      </div>
    </div>
  )
}
