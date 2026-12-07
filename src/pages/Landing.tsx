import { Link } from 'react-router-dom'
import { Building2, ShieldCheck, FileText, Gavel, Users, CheckCircle2, ArrowRight } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 sticky top-0 bg-white/95 backdrop-blur z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center font-bold text-slate-900">B</div>
            <span className="font-bold text-slate-900">Bid a Bilda</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-slate-600 hover:text-slate-900">Sign in</Link>
            <Link to="/login" className="text-sm bg-amber-500 text-slate-900 font-semibold px-4 py-2 rounded-md hover:bg-amber-400">Open demo</Link>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-block text-xs font-semibold bg-amber-500 text-slate-900 px-3 py-1 rounded-full mb-4">PNG public procurement · built for the NPC era</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">Digital tendering and quotation management for construction projects in Papua New Guinea.</h1>
            <p className="mt-5 text-lg text-slate-300">Suppliers publish prices once. Contractors build quotes from those prices. The system compiles the tender pack and screens every bid automatically — including financial standing and debt flags — with a full audit trail.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/login" className="bg-amber-500 text-slate-900 font-semibold px-6 py-3 rounded-md hover:bg-amber-400 flex items-center gap-2">Try the live demo <ArrowRight size={16} /></Link>
              <a href="#how" className="border border-slate-600 text-white px-6 py-3 rounded-md hover:bg-slate-800">How it works</a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h2 className="text-2xl font-bold text-slate-900">Why Bid a Bilda</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">Public and private construction projects in PNG still depend on paper, email and phone calls. Quotes are hard to compare and screening is slow and error-prone.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { icon: Building2, title: 'One shared price catalog', desc: 'Every quote is built from comparable, current supplier prices with validity dates.' },
            { icon: ShieldCheck, title: 'Automatic compliance screening', desc: 'Configurable rules: ownership, registration, tax clearance, financial statements, debt flags, budget cap.' },
            { icon: Gavel, title: 'Sealed bids', desc: 'Bids stay hidden until the owner closes bidding, then open all at once.' },
            { icon: FileText, title: 'One compiled tender pack', desc: 'A single PDF with index for the procuring entity and screening authority.' },
            { icon: Users, title: 'Role-based access', desc: 'Owner, architect, supplier, contractor, evaluator and administrator roles.' },
            { icon: CheckCircle2, title: 'Full audit trail', desc: 'Immutable log of who did what and when, plus email and SMS notices.' },
          ].map((f,i) => (
            <div key={i} className="p-5 border border-slate-200 rounded-lg">
              <f.icon className="text-amber-500 mb-3" size={24} />
              <div className="font-semibold text-slate-900">{f.title}</div>
              <div className="text-sm text-slate-600 mt-1">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="bg-slate-50 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900">How a tender flows</h2>
          <div className="grid md:grid-cols-4 gap-4 mt-8">
            {[
              ['1. Publish', 'Owner publishes the project with budget cap and requirements.'],
              ['2. Price', 'Suppliers keep catalog prices current.'],
              ['3. Quote', 'Contractors build quotes, attach documents, submit sealed bids.'],
              ['4. Open', 'Owner closes bidding; system opens all bids at once.'],
              ['5. Screen', 'Rules run automatically; failures listed with reason.'],
              ['6. Score', 'Evaluators score compliant bids (60% technical, 40% price).'],
              ['7. Award', 'Award recorded and tender pack compiled.'],
            ].map(([t,d],i) => (
              <div key={i} className="bg-white p-4 rounded-lg border border-slate-200">
                <div className="font-semibold text-slate-900 text-sm">{t}</div>
                <div className="text-xs text-slate-600 mt-1">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-slate-900 text-white rounded-xl p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xl font-bold">See the full cycle in the live demo</div>
            <div className="text-slate-300 text-sm mt-1">Publish a K10 million market tender, maintain supplier prices, build a contractor quote, open sealed bids, auto-screen (one bidder rejected for flagged debt), score, award, compile the pack.</div>
          </div>
          <Link to="/login" className="bg-amber-500 text-slate-900 font-semibold px-6 py-3 rounded-md hover:bg-amber-400 whitespace-nowrap">Open demo</Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500">
        Bid a Bilda · Draft v1 · December 2026 · Prepared for the architect firm and presentation to PNGIA
        <div className="mt-2">
          <a href={`${import.meta.env.BASE_URL}process-flow.html`} className="text-amber-700 hover:underline">View the full tender process flow</a>
        </div>
      </footer>
    </div>
  )
}
