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
  evaluation: Evaluation | null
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
  setEvaluation: React.Dispatch<React.SetStateAction<Evaluation | null>>
  setAwards: React.Dispatch<React.SetStateAction<Award[]>>
  setRules: React.Dispatch<React.SetStateAction<Rule[]>>
  setOrganisations: React.Dispatch<React.SetStateAction<Organisation[]>>
  markNotifRead: (id: string) => void
}

const Ctx = createContext<State | null>(null)

const KEY = 'bidabilda_state_v1'

function load(): Partial<State> | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw)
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
  const [evaluation, setEvaluation] = useState<Evaluation | null>(saved?.evaluation ?? seed.evaluation)
  const [awards, setAwards] = useState<Award[]>(saved?.awards ?? seed.awards)
  const [audit, setAudit] = useState<AuditEntry[]>(saved?.audit ?? seed.audit)
  const [notifications, setNotifications] = useState<Notification[]>(saved?.notifications ?? seed.notifications)
  const [rules, setRules] = useState<Rule[]>(saved?.rules ?? seed.rules)
  const [currentUser, setCurrentUser] = useState<User>(saved?.currentUser ?? seed.users[0])

  useEffect(() => {
    const payload = { organisations, projects, catalog, boq, quotes, bids, compliance, evaluation, awards, audit, notifications, rules, currentUser }
    try { localStorage.setItem(KEY, JSON.stringify(payload)) } catch {}
  }, [organisations, projects, catalog, boq, quotes, bids, compliance, evaluation, awards, audit, notifications, rules, currentUser])

  const addAudit = useCallback((a: Omit<AuditEntry,'id'|'at'> & {at?:string}) => {
    setAudit(prev => [{ id: `a-${Date.now()}`, at: a.at ?? new Date().toISOString(), ...a } as AuditEntry, ...prev])
  }, [])
  const addNotification = useCallback((n: Omit<Notification,'id'|'at'|'read'> & {at?:string}) => {
    setNotifications(prev => [{ id: `n-${Date.now()}`, at: n.at ?? new Date().toISOString(), read: false, ...n } as Notification, ...prev])
  }, [])
  const markNotifRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])

  return (
    <Ctx.Provider value={{ organisations, users, projects, catalog, boq, quotes, bids, compliance, evaluation, awards, audit, notifications, rules, currentUser, setCurrentUser, addAudit, addNotification, setProjects, setCatalog, setBoq, setQuotes, setBids, setCompliance, setEvaluation, setAwards, setRules, setOrganisations, markNotifRead }}>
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
