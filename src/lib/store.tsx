import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import * as seed from './seed'
import type { Organisation, User, Project, CatalogItem, BoQItem, Quote, Bid, ComplianceResult, Evaluation, Award, AuditEntry, Notification, Rule } from './types'

interface State {
  organisations: Organisation[]
  users: User[]
  projects: Project[]
  catalog: CatalogItem[]
  boq: BoQItem[]
  quotes: Quote[]
  bids: Bid[]
  compliance: ComplianceResult[]
  evaluations: Evaluation[]
  awards: Award[]
  audit: AuditEntry[]
  notifications: Notification[]
  rules: Rule[]
  currentUser: User
  setCurrentUser: (u: User) => void
  addAudit: (a: Omit<AuditEntry,'id'|'at'> & {at?:string}) => void
  addNotification: (n: Omit<Notification,'id'|'at'|'read'> & {at?:string}) => void
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>
  setCatalog: React.Dispatch<React.SetStateAction<CatalogItem[]>>
  setBoq: React.Dispatch<React.SetStateAction<BoQItem[]>>
  setQuotes: React.Dispatch<React.SetStateAction<Quote[]>>
  setBids: React.Dispatch<React.SetStateAction<Bid[]>>
  setCompliance: React.Dispatch<React.SetStateAction<ComplianceResult[]>>
  setEvaluations: React.Dispatch<React.SetStateAction<Evaluation[]>>
  setAwards: React.Dispatch<React.SetStateAction<Award[]>>
  setRules: React.Dispatch<React.SetStateAction<Rule[]>>
  setOrganisations: React.Dispatch<React.SetStateAction<Organisation[]>>
  markNotifRead: (id: string) => void
  resetDemo: () => void
}

const Ctx = createContext<State | null>(null)

const KEY = 'bidabilda_state_v3'

function load(): Partial<State> | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed?.version !== seed.seedVersion) return null
    return parsed.data ?? null
  } catch { return null }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const saved = load()
  const [organisations, setOrganisations] = useState<Organisation[]>(saved?.organisations ?? seed.organisations)
  const [users] = useState<User[]>(seed.users)
  const [projects, setProjects] = useState<Project[]>(saved?.projects ?? seed.projects)
  const [catalog, setCatalog] = useState<CatalogItem[]>(saved?.catalog ?? seed.catalog)
  const [boq, setBoq] = useState<BoQItem[]>(saved?.boq ?? seed.boq)
  const [quotes, setQuotes] = useState<Quote[]>(saved?.quotes ?? seed.quotes)
  const [bids, setBids] = useState<Bid[]>(saved?.bids ?? seed.bids)
  const [compliance, setCompliance] = useState<ComplianceResult[]>(saved?.compliance ?? seed.compliance)
  const [evaluations, setEvaluations] = useState<Evaluation[]>(saved?.evaluations ?? seed.evaluations)
  const [awards, setAwards] = useState<Award[]>(saved?.awards ?? seed.awards)
  const [audit, setAudit] = useState<AuditEntry[]>(saved?.audit ?? seed.audit)
  const [notifications, setNotifications] = useState<Notification[]>(saved?.notifications ?? seed.notifications)
  const [rules, setRules] = useState<Rule[]>(saved?.rules ?? seed.rules)
  const [currentUser, setCurrentUser] = useState<User>(saved?.currentUser ?? seed.users[0])

  useEffect(() => {
    const data = { organisations, projects, catalog, boq, quotes, bids, compliance, evaluations, awards, audit, notifications, rules, currentUser }
    try { localStorage.setItem(KEY, JSON.stringify({ version: seed.seedVersion, data })) } catch {}
  }, [organisations, projects, catalog, boq, quotes, bids, compliance, evaluations, awards, audit, notifications, rules, currentUser])

  const addAudit = useCallback((a: Omit<AuditEntry,'id'|'at'> & {at?:string}) => {
    setAudit(prev => [{ id: `a-${Date.now()}-${Math.random().toString(36).slice(2,6)}`, at: a.at ?? new Date().toISOString(), ...a } as AuditEntry, ...prev])
  }, [])
  const addNotification = useCallback((n: Omit<Notification,'id'|'at'|'read'> & {at?:string}) => {
    setNotifications(prev => [{ id: `n-${Date.now()}-${Math.random().toString(36).slice(2,6)}`, at: n.at ?? new Date().toISOString(), read: false, ...n } as Notification, ...prev])
  }, [])
  const markNotifRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])
  const resetDemo = useCallback(() => {
    try { localStorage.removeItem(KEY) } catch {}
    window.location.reload()
  }, [])

  return (
    <Ctx.Provider value={{ organisations, users, projects, catalog, boq, quotes, bids, compliance, evaluations, awards, audit, notifications, rules, currentUser, setCurrentUser, addAudit, addNotification, setProjects, setCatalog, setBoq, setQuotes, setBids, setCompliance, setEvaluations, setAwards, setRules, setOrganisations, markNotifRead, resetDemo }}>
      {children}
    </Ctx.Provider>
  )
}

export function useApp() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useApp outside provider')
  return c
}

export function orgById(id: string, orgs: Organisation[]) { return orgs.find(o => o.id === id) }
