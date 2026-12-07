import { useApp } from '../lib/store'
import { Link, useNavigate } from 'react-router-dom'
import { money, statusColor, statusLabel, fmtDate } from '../lib/format'
import { Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Project, ProjectRequirements } from '../lib/types'
import { newId } from '../lib/workflow'
import { Field, Modal } from '../components/ui'

type Filter = 'all' | 'draft' | 'open' | 'closed' | 'awarded'

export default function Projects() {
  const { projects, organisations, currentUser, catalog, setProjects, setBoq, addAudit, addNotification } = useApp()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState(false)
  const canCreate = currentUser.role === 'owner' || currentUser.role === 'admin'
  const myOrg = organisations.find(o => o.id === currentUser.orgId)

  const filtered = useMemo(() => {
    const term = q.toLowerCase()
    return projects.filter(p => {
      if (term && !p.name.toLowerCase().includes(term) && !p.code.toLowerCase().includes(term) && !p.location.toLowerCase().includes(term)) return false
      if (filter === 'draft') return p.status === 'draft'
      if (filter === 'open') return p.status === 'published' || p.status === 'bidding'
      if (filter === 'closed') return p.status === 'closed' || p.status === 'screened' || p.status === 'scored'
      if (filter === 'awarded') return p.status === 'awarded'
      return true
    })
  }, [projects, q, filter])

  const orgName = (id: string) => organisations.find(o => o.id === id)?.name ?? id
  const counts: Record<Filter, number> = {
    all: projects.length,
    draft: projects.filter(p => p.status === 'draft').length,
    open: projects.filter(p => p.status === 'published' || p.status === 'bidding').length,
    closed: projects.filter(p => ['closed', 'screened', 'scored'].includes(p.status)).length,
    awarded: projects.filter(p => p.status === 'awarded').length,
  }

  return (
    <div className="page">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="page-title">Projects & Tenders</h1>
          <p className="page-sub">Every procurement project and its live tender stage.</p>
        </div>
        {canCreate && (
          <button onClick={() => setOpen(true)} className="btn btn-primary">
            <Plus size={16} /> New project
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search projects..." className="input pl-9" />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
          {(['all', 'draft', 'open', 'closed', 'awarded'] as Filter[]).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`chip px-3 py-1.5 capitalize border ${filter === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'}`}>
              {f} <span className={filter === f ? 'text-slate-300' : 'text-slate-400'}>{counts[f]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop table */}
      <div className="card hidden md:block overflow-hidden">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th className="th">Code</th>
                <th className="th">Project</th>
                <th className="th">Owner</th>
                <th className="th">Location</th>
                <th className="th text-right">Budget cap</th>
                <th className="th">Status</th>
                <th className="th">Closes</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="tr hover:bg-slate-50">
                  <td className="td font-mono text-xs whitespace-nowrap">{p.code}</td>
                  <td className="td">
                    <Link to={`/projects/${p.id}`} className="link">{p.name}</Link>
                    <div className="text-xs text-slate-500">{p.category}</div>
                  </td>
                  <td className="td text-xs">{orgName(p.ownerOrgId)}</td>
                  <td className="td text-xs">{p.location}</td>
                  <td className="td text-right whitespace-nowrap">{money(p.budgetCap)}</td>
                  <td className="td"><span className={`chip ${statusColor(p.status)}`}>{statusLabel(p.status)}</span></td>
                  <td className="td text-xs whitespace-nowrap">{p.biddingClosesAt ? fmtDate(p.biddingClosesAt) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-6 text-sm text-slate-500">No projects match this search.</div>}
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {filtered.map(p => (
          <Link key={p.id} to={`/projects/${p.id}`} className="block card-p active:bg-slate-50">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-semibold text-slate-900 leading-snug">{p.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{p.code} · {p.location}</div>
              </div>
              <span className={`chip ${statusColor(p.status)}`}>{statusLabel(p.status)}</span>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-slate-600">
              <span className="truncate pr-2">{orgName(p.ownerOrgId)}</span>
              <span className="font-semibold text-slate-900 whitespace-nowrap">{money(p.budgetCap)}</span>
            </div>
            {p.biddingClosesAt && <div className="text-[11px] text-slate-500 mt-1">Bidding closes {fmtDate(p.biddingClosesAt)}</div>}
          </Link>
        ))}
        {filtered.length === 0 && <div className="card-p text-sm text-slate-500">No projects match this search.</div>}
      </div>

      <NewProjectModal
        open={open}
        onClose={() => setOpen(false)}
        ownerOrgId={currentUser.orgId}
        ownerOrgName={myOrg?.name ?? 'Procuring entity'}
        existingCount={projects.length}
        catalog={catalog}
        onCreate={(project, lines) => {
          setProjects(prev => [project, ...prev])
          setBoq(prev => [...prev, ...lines])
          addAudit({ actor: currentUser.name, role: currentUser.role, action: 'CREATE_PROJECT', entity: 'Project', entityId: project.id, details: `Created project ${project.name} (${money(project.budgetCap)}).` })
          addNotification({ toOrgId: currentUser.orgId, channel: 'in-app', title: 'Draft project created', body: `${project.name} is ready for a bill of quantities and publication.` })
          setOpen(false)
          navigate(`/projects/${project.id}`)
        }}
      />
    </div>
  )
}

const boqTemplate: { code: string; description: string; unit: string; item: string; quantity: number }[] = [
  { code: '1.1', description: 'Site clearing and earthworks', unit: 'lump sum', item: '', quantity: 1 },
  { code: '2.1', description: 'Ready-mix concrete 25MPa', unit: 'm3', item: 'ITM-006', quantity: 120 },
  { code: '2.2', description: 'Reinforcement bar 12mm', unit: 'tonne', item: 'ITM-002', quantity: 20 },
  { code: '2.3', description: 'Reinforcement bar 16mm', unit: 'tonne', item: 'ITM-003', quantity: 12 },
  { code: '3.1', description: 'Concrete hollow block 200mm', unit: 'each', item: 'ITM-005', quantity: 8000 },
  { code: '3.2', description: 'Cement (OPC) 50kg bag', unit: 'bag', item: 'ITM-001', quantity: 1200 },
  { code: '4.1', description: 'Roofing iron 0.42mm', unit: 'sheet', item: 'ITM-007', quantity: 600 },
  { code: '5.1', description: 'Electrical cable 2.5mm2', unit: 'roll', item: 'ITM-011', quantity: 20 },
  { code: '5.2', description: 'PVC pipe 100mm', unit: 'length', item: 'ITM-010', quantity: 60 },
  { code: '6.1', description: 'Aggregate 20mm', unit: 'm3', item: 'ITM-019', quantity: 150 },
  { code: '6.2', description: 'Sand (river)', unit: 'm3', item: 'ITM-020', quantity: 200 },
  { code: '7.1', description: 'Timber 50x100', unit: 'm', item: 'ITM-009', quantity: 500 },
]

function NewProjectModal({
  open, onClose, ownerOrgId, ownerOrgName, existingCount, catalog, onCreate,
}: {
  open: boolean
  onClose: () => void
  ownerOrgId: string
  ownerOrgName: string
  existingCount: number
  catalog: { id: string; code: string; supplierOrgId: string }[]
  onCreate: (project: Project, lines: import('../lib/types').BoQItem[]) => void
}) {
  const [name, setName] = useState('')
  const [budget, setBudget] = useState('5000000')
  const [location, setLocation] = useState('Port Moresby')
  const [province, setProvince] = useState('National Capital District')
  const [category, setCategory] = useState('Building construction')
  const [rule, setRule] = useState<ProjectRequirements['ownershipRule']>('national-only')
  const [period, setPeriod] = useState('30')

  const year = new Date().getFullYear()
  const code = `${ownerOrgName.split(' ').map(w => w[0]).join('').slice(0, 4).toUpperCase()}-${year}-${String(existingCount + 1).padStart(3, '0')}`
  const budgetNumber = Number(budget) || 0
  const valid = name.trim().length > 2 && budgetNumber > 0

  function submit() {
    if (!valid) return
    const id = newId('proj')
    const req: ProjectRequirements = {
      ownershipRule: rule,
      localContentMin: rule === 'national-only' ? 100 : rule === 'local-content-50' ? 50 : 0,
      taxClearanceRequired: true,
      financialStatementsRequired: true,
      debtCheck: true,
      budgetCapEnforced: true,
      tenderValidityDays: 90,
      biddingPeriodDays: Math.max(7, Number(period) || 30),
    }
    const project: Project = {
      id,
      code,
      name: name.trim(),
      description: `${category} project procured by ${ownerOrgName} in ${location}, ${province}. Requirements and budget cap set in the tender dossier.`,
      ownerOrgId,
      location,
      province,
      budgetCap: budgetNumber,
      currency: 'PGK',
      status: 'draft',
      createdAt: new Date().toISOString(),
      category,
      requirements: req,
    }
    const lines = boqTemplate.map((t, i) => ({
      id: `boq-${id}-${i + 1}`,
      projectId: id,
      code: t.code,
      description: t.description,
      unit: t.unit,
      quantity: t.quantity,
      catalogItemId: t.item ? catalog.find(c => c.supplierOrgId === 'org-brianbell' && c.code === t.item)?.id : undefined,
    }))
    onCreate(project, lines)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New procurement project"
      description="Creates a draft with a starter bill of quantities."
      footer={
        <>
          <button onClick={onClose} className="btn btn-ghost w-full sm:w-auto">Cancel</button>
          <button onClick={submit} disabled={!valid} className="btn btn-primary w-full sm:w-auto">Create draft</button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Project name">
          <input value={name} onChange={e => setName(e.target.value)} className="input" placeholder="e.g. Waigani Bus Stop Upgrade" />
        </Field>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Budget cap (PGK)" hint="Bids above this are rejected by rule.">
            <input value={budget} onChange={e => setBudget(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" className="input" />
          </Field>
          <Field label="Reference code">
            <input value={code} readOnly className="input bg-slate-50 font-mono text-xs" />
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Location">
            <input value={location} onChange={e => setLocation(e.target.value)} className="input" />
          </Field>
          <Field label="Province">
            <input value={province} onChange={e => setProvince(e.target.value)} className="input" />
          </Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label="Category">
            <select value={category} onChange={e => setCategory(e.target.value)} className="input">
              {['Building construction', 'Roads & drainage', 'Water & sanitation', 'Health facilities', 'Marine works', 'Electrical works'].map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Bidding period (days)">
            <input value={period} onChange={e => setPeriod(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" className="input" />
          </Field>
        </div>
        <Field label="Ownership rule" hint="Screening uses this to check bidders' national ownership.">
          <select value={rule} onChange={e => setRule(e.target.value as ProjectRequirements['ownershipRule'])} className="input">
            <option value="national-only">100% nationally owned (reserved tender)</option>
            <option value="local-content-50">At least 50% local content</option>
            <option value="open">Open to all bidders</option>
          </select>
        </Field>
        <div className="text-xs text-slate-500">
          Owner: {ownerOrgName}. You can edit the BoQ and publish from the project page once the draft is created.
        </div>
      </div>
    </Modal>
  )
}
