import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export function Modal({
  open, onClose, title, description, children, footer,
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div className="absolute inset-0 bg-slate-900/60" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className="relative w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-xl shadow-xl max-h-[92vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 px-4 sm:px-5 py-3.5 border-b border-slate-200">
          <div>
            <h2 className="font-semibold text-slate-900">{title}</h2>
            {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="p-1.5 -mr-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100">
            <X size={18} />
          </button>
        </div>
        <div className="px-4 sm:px-5 py-4 overflow-y-auto">{children}</div>
        {footer && <div className="px-4 sm:px-5 py-3 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">{footer}</div>}
      </div>
    </div>
  )
}

export function Empty({ title, body, action }: { title: string; body?: string; action?: React.ReactNode }) {
  return (
    <div className="card-p text-center py-10">
      <div className="font-medium text-slate-800">{title}</div>
      {body && <div className="text-sm text-slate-500 mt-1 max-w-md mx-auto">{body}</div>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="block text-[11px] text-slate-500 mt-1">{hint}</span>}
    </label>
  )
}

export function Stat({ label, value, hint, icon: Icon, tone }: {
  label: string
  value: string | number
  hint?: string
  icon?: React.ComponentType<{ size?: number; className?: string }>
  tone?: 'amber' | 'emerald' | 'blue' | 'red'
}) {
  const tones: Record<string, string> = {
    amber: 'text-amber-600',
    emerald: 'text-emerald-600',
    blue: 'text-blue-600',
    red: 'text-red-600',
  }
  return (
    <div className="card p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="text-[11px] sm:text-xs text-slate-500">{label}</div>
        {Icon && <Icon size={16} className={tone ? tones[tone] : 'text-amber-500'} />}
      </div>
      <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 leading-tight">{value}</div>
      {hint && <div className="text-[11px] text-slate-500 mt-0.5">{hint}</div>}
    </div>
  )
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'warn' | 'success' | 'danger'; children: React.ReactNode }) {
  const map = {
    info: 'bg-slate-50 border-slate-200 text-slate-700',
    warn: 'bg-amber-50 border-amber-200 text-amber-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    danger: 'bg-red-50 border-red-200 text-red-800',
  }
  return <div className={`rounded-md border px-3 py-2 text-xs sm:text-sm ${map[tone]}`}>{children}</div>
}
