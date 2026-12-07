import { writeFileSync, mkdirSync } from 'node:fs'

const lanes = [
  { key: 'owner', name: 'Client / procuring entity', sub: 'Approves · publishes · awards', color: '#0284c7', bg: '#eff6ff', border: '#bfdbfe', text: '#075985' },
  { key: 'architect', name: 'Architect / consultant', sub: 'Design · BoQ · clarifications', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe', text: '#5b21b6' },
  { key: 'supplier', name: 'Suppliers & contractors', sub: 'Quotes · sealed bids', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0', text: '#065f46' },
  { key: 'committee', name: 'Evaluation committee', sub: 'Opening · screening · scoring', color: '#d97706', bg: '#fffbeb', border: '#fde68a', text: '#92400e' },
  { key: 'platform', name: 'Bid a Bilda platform', sub: 'Rules · security · audit', color: '#f59e0b', bg: '#0f172a', border: '#334155', text: '#e2e8f0' },
]

const stages = [
  { n: '01', name: 'Plan & budget', tag: 'Draft' },
  { n: '02', name: 'Approve & advertise', tag: 'Published' },
  { n: '03', name: 'Bidding window', tag: 'Bidding open' },
  { n: '04', name: 'Close & open', tag: 'Bids closed' },
  { n: '05', name: 'Compliance screening', tag: 'Screened' },
  { n: '06', name: 'Evaluate & score', tag: 'Scored' },
  { n: '07', name: 'Recommend & approve', tag: 'Approval' },
  { n: '08', name: 'Award & notify', tag: 'Awarded' },
  { n: '09', name: 'Contract & close-out', tag: 'Contract' },
]

const actions = {
  owner: {
    0: 'Confirm scope, funding & approval path',
    1: 'Publish tender notice',
    6: 'Approve recommendation',
    7: 'Issue award letter',
    8: 'Sign contract',
  },
  architect: {
    0: 'Design + Bill of Quantities',
    1: 'Clarifications & addenda',
    2: 'Answer bidder queries',
  },
  supplier: {
    2: 'Price catalog items, build & submit sealed bid',
  },
  committee: {
    3: 'Two-person bid opening',
    4: 'Review exceptions & evidence',
    5: 'Technical scoring & moderation',
    6: 'Evaluation report & recommendation',
  },
  platform: {
    0: 'Budget-cap check · rule template',
    1: 'Tender pack v1.0 · email + SMS alerts',
    2: 'Sealed storage · deadline lock',
    3: 'Auto-close · hash verification',
    4: '7 rule-based compliance checks',
    5: 'Price scoring · ranking',
    6: 'NEC pack if above K10M',
    7: 'Notify all bidders · pack reference',
    8: 'Immutable audit trail · archive',
  },
}

const gates = {
  0: { q: 'Funding within approved ceiling', fail: 'return to client' },
  1: { q: 'Open at least 21 days · pack complete', fail: 're-advertise' },
  2: { q: 'Bid complete before deadline', fail: 'late bid locked out' },
  3: { q: 'At least 2 valid bids', fail: 're-tender' },
  4: { q: 'All mandatory checks pass', fail: 'reject & notify' },
  5: { q: 'Scores moderated & signed', fail: 're-score' },
  6: { q: 'Owner approves · NEC above K10M', fail: 'return to committee' },
  7: { q: 'Standstill / appeal window closed', fail: 'hold award' },
  8: { q: 'Contract lodged in register', fail: 'escalate' },
}

const checks = [
  'IPA registration',
  'IRC tax clearance',
  'Financial statements',
  'Debt register',
  'National ownership',
  'Local content ≥ 50%',
  'Budget cap',
]

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const laneRows = lanes
  .map(
    l => `
    <div class="lane-label" style="--dot:${l.color}">
      <span class="dot"></span>
      <div>
        <div class="lane-name">${esc(l.name)}</div>
        <div class="lane-sub">${esc(l.sub)}</div>
      </div>
    </div>
    ${stages
      .map((s, i) => {
        const t = actions[l.key]?.[i]
        if (!t) return `<div class="cell empty"></div>`
        if (l.key === 'platform')
          return `<div class="cell"><div class="card" style="background:${l.bg};border-color:${l.border};color:${l.text}">${esc(t)}</div></div>`
        return `<div class="cell"><div class="card" style="background:${l.bg};border-color:${l.border};color:${l.text};--acc:${l.color}">${esc(t)}</div></div>`
      })
      .join('')}
  `
  )
  .join('')

const gateRow = `
  <div class="lane-label gate-label">
    <span class="diamond"></span>
    <div>
      <div class="lane-name">Control gate</div>
      <div class="lane-sub">Pass / fail decision point</div>
    </div>
  </div>
  ${stages
    .map((s, i) => {
      const g = gates[i]
      return `<div class="cell"><div class="gate"><div class="gate-q"><span class="diamond-sm"></span>${esc(g.q)}</div><div class="gate-fail">✗ ${esc(g.fail)}</div></div></div>`
    })
    .join('')}
`

const stageHead = stages
  .map(
    (s, i) => `
    <div class="stage-head">
      <div class="stage-top">
        <span class="stage-n">${s.n}</span>
        ${i < stages.length - 1 ? '<span class="stage-arrow">›</span>' : ''}
      </div>
      <div class="stage-name">${esc(s.name)}</div>
      <div class="stage-tag">${esc(s.tag)}</div>
    </div>`
  )
  .join('')

const checkChips = checks
  .map(
    (c, i) => `
    <div class="check">
      <span class="check-n">${i + 1}</span>
      <span>${esc(c)}</span>
      <span class="check-yes">✓</span>
    </div>`
  )
  .join('')

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Bid a Bilda — tender process flow</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { background: #e2e8f0; }
  body {
    font-family: "Inter", "Segoe UI", "Helvetica Neue", Arial, "Liberation Sans", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  #artboard {
    width: 1800px;
    background: #ffffff;
    color: #0f172a;
    overflow: hidden;
  }

  /* ---------- header ---------- */
  .hero {
    position: relative;
    background: #0f172a;
    padding: 34px 40px 30px;
    color: #fff;
    overflow: hidden;
  }
  .hero::before {
    content: "";
    position: absolute;
    inset: -40% -10% auto auto;
    width: 900px; height: 900px;
    background: radial-gradient(circle, rgba(245,158,11,.18), transparent 62%);
  }
  .hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(rgba(148,163,184,.08) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(148,163,184,.08) 1px, transparent 1px);
    background-size: 44px 44px;
    mask-image: linear-gradient(90deg, transparent, #000 60%);
  }
  .hero-row { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 40px; }
  .brand { display: flex; align-items: center; gap: 18px; }
  .logo {
    width: 64px; height: 64px; border-radius: 14px;
    background: #f59e0b; color: #0f172a;
    display: flex; align-items: center; justify-content: center;
    font-size: 34px; font-weight: 800; letter-spacing: -1px;
    box-shadow: 0 8px 24px rgba(245,158,11,.35);
  }
  .brand h1 { font-size: 34px; line-height: 1.1; letter-spacing: -0.6px; font-weight: 750; }
  .brand p { margin-top: 6px; font-size: 14.5px; color: #94a3b8; letter-spacing: .1px; }
  .hero-meta { text-align: right; }
  .hero-meta .kicker { font-size: 10px; letter-spacing: 2.4px; text-transform: uppercase; color: #fbbf24; font-weight: 700; }
  .hero-meta .line { margin-top: 8px; font-size: 13px; color: #cbd5e1; }
  .hero-meta .chips { margin-top: 12px; display: flex; gap: 8px; justify-content: flex-end; }
  .hero-meta .chip { font-size: 10.5px; padding: 4px 10px; border: 1px solid rgba(148,163,184,.35); border-radius: 999px; color: #e2e8f0; }
  .hairline { height: 4px; background: linear-gradient(90deg, #f59e0b 0 18%, #fbbf24 18% 34%, #334155 34% 100%); }

  /* ---------- body ---------- */
  .body { padding: 30px 40px 26px; }
  .section-top { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 14px; }
  .section-title { font-size: 11px; letter-spacing: 2.2px; text-transform: uppercase; color: #b45309; font-weight: 750; }
  .section-sub { font-size: 12px; color: #64748b; margin-top: 4px; }
  .section-note { font-size: 10.5px; color: #94a3b8; max-width: 520px; text-align: right; line-height: 1.5; }

  /* ---------- matrix ---------- */
  .matrix {
    display: grid;
    grid-template-columns: 190px repeat(9, 1fr);
    column-gap: 7px;
    row-gap: 6px;
  }
  .corner {
    display: flex; align-items: flex-end; padding: 0 0 8px 2px;
    font-size: 9px; letter-spacing: 1.6px; text-transform: uppercase; color: #94a3b8; font-weight: 700;
  }
  .stage-head {
    background: #f8fafc; border: 1px solid #e2e8f0; border-top: 3px solid #f59e0b;
    border-radius: 8px; padding: 8px 9px 9px; min-height: 70px;
    display: flex; flex-direction: column;
  }
  .stage-top { display: flex; align-items: center; justify-content: space-between; }
  .stage-n {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 22px; height: 22px; padding: 0 5px; border-radius: 6px;
    background: #0f172a; color: #fff; font-size: 11px; font-weight: 700; letter-spacing: .2px;
  }
  .stage-arrow { color: #cbd5e1; font-size: 17px; line-height: 1; font-weight: 700; }
  .stage-name { margin-top: 7px; font-size: 12px; font-weight: 700; line-height: 1.25; letter-spacing: -.15px; }
  .stage-tag { margin-top: auto; padding-top: 8px; font-size: 8.5px; letter-spacing: 1.1px; text-transform: uppercase; color: #94a3b8; font-weight: 650; }

  .lane-label {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: 8px; background: #f8fafc; border: 1px solid #eef2f7;
  }
  .lane-label .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--dot); flex: none; box-shadow: 0 0 0 3px color-mix(in srgb, var(--dot) 18%, white); }
  .lane-name { font-size: 11.5px; font-weight: 700; line-height: 1.25; letter-spacing: -.1px; }
  .lane-sub { margin-top: 2px; font-size: 9px; color: #94a3b8; }

  .cell { min-height: 74px; display: flex; }
  .cell.empty { min-height: 74px; }
  .card {
    flex: 1; border: 1px solid; border-radius: 8px; padding: 8px 9px;
    font-size: 11px; line-height: 1.38; font-weight: 600;
    box-shadow: 0 1px 2px rgba(15,23,42,.04);
  }
  .card[style*="--acc"] { border-left: 3px solid var(--acc); }
  .card:not([style*="--acc"]) { border-left: 3px solid #f59e0b; }

  .gate-label { background: #fff1f2; border-color: #fecdd3; }
  .diamond { width: 10px; height: 10px; background: #e11d48; transform: rotate(45deg); flex: none; border-radius: 2px; }
  .gate { flex: 1; border: 1px dashed #fda4af; background: #fff1f2; border-radius: 8px; padding: 8px 9px; display: flex; flex-direction: column; justify-content: center; }
  .gate-q { display: flex; gap: 7px; align-items: flex-start; font-size: 10.5px; font-weight: 700; line-height: 1.32; color: #9f1239; }
  .diamond-sm { width: 7px; height: 7px; margin-top: 3px; background: #e11d48; transform: rotate(45deg); flex: none; border-radius: 1px; }
  .gate-fail { margin-top: 5px; font-size: 8.5px; color: #e11d48; font-weight: 650; letter-spacing: .1px; }

  /* ---------- compliance strip ---------- */
  .strip {
    margin-top: 18px; border: 1px solid #e2e8f0; border-radius: 10px;
    background: #f8fafc; padding: 16px 20px;
    display: grid; grid-template-columns: 1fr 330px; gap: 22px; align-items: center;
  }
  .strip-kicker { font-size: 9.5px; letter-spacing: 1.8px; text-transform: uppercase; color: #b45309; font-weight: 750; }
  .strip-title { margin-top: 5px; font-size: 13px; font-weight: 700; color: #0f172a; }
  .checks { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  .check {
    display: inline-flex; align-items: center; gap: 6px; background: #fff;
    border: 1px solid #dbe3ec; border-radius: 999px; padding: 5px 9px 5px 5px;
    font-size: 10px; font-weight: 600; color: #334155;
  }
  .check-n { width: 15px; height: 15px; border-radius: 50%; background: #0f172a; color: #fff; font-size: 8px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .check-yes { color: #059669; font-size: 9px; font-weight: 800; }
  .outcomes { display: flex; flex-direction: column; gap: 7px; }
  .outcome { border-radius: 8px; padding: 9px 11px; font-size: 10px; line-height: 1.4; }
  .outcome b { display: block; font-size: 9px; letter-spacing: 1.2px; text-transform: uppercase; margin-bottom: 2px; }
  .outcome.pass { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; }
  .outcome.fail { background: #fff1f2; border: 1px solid #fecdd3; color: #9f1239; }

  /* ---------- footer ---------- */
  .footer {
    display: flex; align-items: flex-start; justify-content: space-between; gap: 40px;
    margin-top: 18px; padding-top: 14px; border-top: 1px solid #e2e8f0;
    font-size: 9.5px; color: #94a3b8; line-height: 1.5;
  }
  .footer b { color: #64748b; font-weight: 700; }
</style>
</head>
<body>
<div id="artboard">
  <div class="hero">
    <div class="hero-row">
      <div class="brand">
        <div class="logo">B</div>
        <div>
          <h1>Bid a Bilda</h1>
          <p>Digital tendering &amp; quotation management — end-to-end process flow</p>
        </div>
      </div>
      <div class="hero-meta">
        <div class="kicker">Papua New Guinea · Construction procurement</div>
        <div class="line">From planning and advertising to award, contract and audit</div>
        <div class="chips">
          <span class="chip">9 stages</span>
          <span class="chip">5 actor lanes</span>
          <span class="chip">9 control gates</span>
          <span class="chip">Draft v1 · Dec 2026</span>
        </div>
      </div>
    </div>
  </div>
  <div class="hairline"></div>

  <div class="body">
    <div class="section-top">
      <div>
        <div class="section-title">Tender lifecycle</div>
        <div class="section-sub">Each row is an actor; each column is a stage; each gate must pass before the process advances.</div>
      </div>
      <div class="section-note">Every action, decision and notification is written to the immutable audit trail. Rejected bids receive reasons and a 7-day appeal window.</div>
    </div>

    <div class="matrix">
      <div class="corner">Actor / stage</div>
      ${stageHead}
      ${laneRows}
      ${gateRow}
    </div>

    <div class="strip">
      <div>
        <div class="strip-kicker">Stage 05 · compliance screening</div>
        <div class="strip-title">Seven automated checks decide whether a bid can be evaluated at all</div>
        <div class="checks">${checkChips}</div>
      </div>
      <div class="outcomes">
        <div class="outcome pass"><b>All pass</b>Bid proceeds to technical &amp; price scoring (Stage 06)</div>
        <div class="outcome fail"><b>Any fail</b>Bid rejected · reason logged · bidder notified · 7-day appeal</div>
      </div>
    </div>

    <div class="footer">
      <div><b>Regulatory alignment:</b> National Procurement Act 2018 and NPC guidelines · NEC approval above K10M · reserved tenders to K10M for national companies · 50% local content above K10M · IPA registration and IRC tax clearance · DICT ICT security standards.</div>
      <div style="text-align:right; flex:none;"><b>Bid a Bilda</b> · demo concept for client review<br/>Prepared for AvansTechWorld · December 2026</div>
    </div>
  </div>
</div>
</body>
</html>`

mkdirSync('public', { recursive: true })
writeFileSync('public/process-flow.html', html)
console.log('written public/process-flow.html', html.length, 'bytes')
