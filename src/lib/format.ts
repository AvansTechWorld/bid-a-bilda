export function money(n: number, currency = 'PGK'): string {
  const symbol = currency === 'PGK' ? 'K' : currency
  return `${symbol} ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
export function compact(n: number): string {
  if (n >= 1e9) return (n/1e9).toFixed(1) + 'B'
  if (n >= 1e6) return (n/1e6).toFixed(1) + 'M'
  if (n >= 1e3) return (n/1e3).toFixed(1) + 'K'
  return n.toFixed(0)
}
export function fmtDate(s: string): string {
  try { return new Date(s).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) } catch { return s }
}
export function fmtDateTime(s: string): string {
  try { return new Date(s).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) } catch { return s }
}
export function statusColor(s: string): string {
  const m: Record<string,string> = {
    draft: 'bg-slate-200 text-slate-700',
    published: 'bg-blue-100 text-blue-700',
    bidding: 'bg-amber-100 text-amber-700',
    closed: 'bg-orange-100 text-orange-700',
    screened: 'bg-purple-100 text-purple-700',
    scored: 'bg-indigo-100 text-indigo-700',
    awarded: 'bg-emerald-100 text-emerald-700',
  }
  return m[s] || 'bg-slate-200 text-slate-700'
}
export function statusLabel(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
