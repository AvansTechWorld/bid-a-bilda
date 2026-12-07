import { useApp } from '../lib/store'
import { fmtDateTime } from '../lib/format'
import { Bell } from 'lucide-react'

export default function Notifications() {
  const { notifications, markNotifRead } = useApp()
  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
        <p className="text-slate-600 text-sm">Email and SMS alerts for deadlines and results.</p>
      </div>
      <div className="space-y-3">
        {notifications.map(n => (
          <div key={n.id} className={`bg-white rounded-lg border p-4 ${n.read ? 'border-slate-200' : 'border-amber-300'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell size={14} className={n.read ? 'text-slate-400' : 'text-amber-500'} />
                <span className="font-medium text-slate-900">{n.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{n.channel}</span>
                {!n.read && <button onClick={() => markNotifRead(n.id)} className="text-xs text-amber-600 hover:underline">Mark read</button>}
              </div>
            </div>
            <div className="text-sm text-slate-600 mt-1">{n.body}</div>
            <div className="text-[10px] text-slate-400 mt-1">{fmtDateTime(n.at)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
