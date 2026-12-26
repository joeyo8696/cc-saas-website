'use client'

import { faqs } from './faqs'
import { useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, Pause, Play } from 'lucide-react'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/Footer'
import { useDemoModal } from '@/components/DemoModalProvider'
import BrowserFrame from '@/components/ui/BrowserFrame'
import ExpandableBrowserFrame from '@/components/ui/ExpandableBrowserFrame'
import '../dwellex/dwellex.css'
import './intakeos.css'

type Tab = 'builder' | 'scoring' | 'timelines' | 'transfer' | 'inbox' | 'analytics'

const leadStages = [
  {
    label: 'Capture',
    actor: 'Prospective client',
    actorMeta: 'Website chat · MVA',
    initials: 'JR',
    message: 'I was rear-ended last week and still dealing with the hospital bills. Can someone look at this?',
    reply: 'Thanks — a few questions so we can route this correctly.',
    status: 'Intake conversation started',
    detail: 'Case type: MVA · Form path branched',
    panelTitle: 'IntakeOS inbox',
    panelMeta: 'Lead #4821 · Example',
    panelBody: 'Transcript and answers stay with the lead from the first message.',
  },
  {
    label: 'Qualify',
    actor: 'Waypoint',
    actorMeta: 'Firm criteria applied',
    initials: 'WP',
    message: "Severity, urgency and completeness scored against your firm's rules.",
    reply: 'Meets intake criteria — prioritize review.',
    status: 'Qualified for follow-up',
    detail: 'Score ready · Clarification tasks flagged',
    panelTitle: 'Case assessment',
    panelMeta: 'Scoring breakdown',
    panelBody: 'Your team sees why it ranked — not just a number.',
  },
  {
    label: 'Connect',
    actor: 'Live transfer',
    actorMeta: 'Peak intent handoff',
    initials: 'LT',
    message: 'Qualified lead waiting — agent available with full transcript on screen.',
    reply: 'Connecting now.',
    status: 'Warm handoff in progress',
    detail: 'Context attached · Softphone ready',
    panelTitle: 'Agent inbox',
    panelMeta: 'Live transfer queue',
    panelBody: 'Intake staff pick up with the conversation already captured.',
  },
  {
    label: 'Sign',
    actor: 'E-sign retainer',
    actorMeta: 'Same session',
    initials: 'ES',
    message: 'Retainer pre-filled from intake answers. Signature collected in-browser.',
    reply: 'Signed. Syncing to case management.',
    status: 'Client signed · CRM synced',
    detail: 'Filevine / Clio / Litify push complete',
    panelTitle: 'Case start',
    panelMeta: 'Signed matter',
    panelBody: 'The signed case and intake package land where your team already works.',
  },
]

const features: Record<Tab, {
  title: ReactNode
  body: string
  bullets: string[]
  img: string
  imgAlt: string
  extra?: ReactNode
}> = {
  builder: {
    title: <>The right questions.<br />In the right order.</>,
    body: 'Build an intake that follows the answers. Visual branching lets each case type take its own path.',
    bullets: [
      'Contact fields, dates and multiple choice',
      'Conditional questions and document uploads',
      'Intake embedded in your existing website',
    ],
    img: '/images/intake-builder.png',
    imgAlt: 'Case Compass visual intake form builder with connected question nodes',
  },
  scoring: {
    title: <>Less sorting.<br />More informed decisions.</>,
    body: "See a lead's scoring breakdown alongside the intake transcript, with clarification tasks for missing information.",
    bullets: [
      "Your firm's criteria, applied consistently",
      'Severity, urgency and case-value dimensions',
      'Completeness and AI confidence in view',
    ],
    img: '/images/intake-scoring.png',
    imgAlt: 'Waypoint lead scoring with case assessment and intake transcript',
    extra: (
      <Link className="text-link" href="/solutions/waypoint">Explore Waypoint ↗</Link>
    ),
  },
  timelines: {
    title: <>What happens next.<br />Already built in.</>,
    body: 'Visual workflows that run after intake — follow-ups, document requests, CRM sync and e-sign handoffs without staff chasing every step.',
    bullets: [
      'Drag-and-drop timeline builder',
      'SMS, email and task automation',
      'Conditional routing by case type',
    ],
    img: '/images/timeline-builder.png',
    imgAlt: 'Case Compass timeline builder with automated workflow steps',
  },
  transfer: {
    title: <>Warm handoffs.<br />At peak intent.</>,
    body: 'When a lead qualifies, route them to available intake staff in real time — with the transcript and case context already on screen.',
    bullets: [
      'Live queue with agent assignment',
      'Full intake context before pickup',
      'Browser softphone and speed-to-lead tracking',
    ],
    img: '/images/agent-platform-live-transfer-inbox.png',
    imgAlt: 'Live transfer inbox with agent assignment and lead queue',
    extra: (
      <Link className="text-link" href="/solutions/agent-platform">Explore Agent Workforce ↗</Link>
    ),
  },
  inbox: {
    title: <>Context stays<br />with the conversation.</>,
    body: 'Give your team a shared place to review incoming leads and move the right work forward.',
    bullets: [
      'Intake details accessible to your team',
      'Live transfer with agent assignment',
      'Follow-up through SMS and email sequences',
    ],
    img: '/images/intake.png',
    imgAlt: 'IntakeOS lead inbox and intake workspace',
  },
  analytics: {
    title: <>See what converts.<br />Not just what comes in.</>,
    body: 'Track intake completion, source quality and conversion through to signed retainers — so the next campaign decision has more behind it than a lead count.',
    bullets: [
      'Full-funnel visibility by source and campaign',
      'Team and channel performance',
      'Exportable reporting for marketing and ops',
    ],
    img: '/images/intake-analytics.png',
    imgAlt: 'Intake analytics with end-status breakdown and marketing funnel',
  },
}

const stepCopy = [
  {
    title: 'Collect the facts.',
    body: 'A driver reports a rear-end collision in chat. Your intake flow asks when it happened and what treatment they received.',
  },
  {
    title: 'Review the case summary.',
    body: 'Waypoint applies your criteria and gives staff a written summary, scores by category and flags to review.',
  },
  {
    title: 'Connect with an agent.',
    body: 'An available agent sees the transcript and can ask about missing details. If everyone is busy, schedule a callback.',
  },
  {
    title: 'Sign and sync.',
    body: 'If your team decides to proceed, the driver can sign a prefilled retainer online. Send the signed case and intake details to your system.',
  },
]

function LeadFlowDemo({
  stage,
  setStage,
  playing,
  setPlaying,
}: {
  stage: number
  setStage: Dispatch<SetStateAction<number>>
  playing: boolean
  setPlaying: (v: boolean) => void
}) {
  useEffect(() => {
    if (!playing || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return
    const t = setInterval(() => setStage(s => (s + 1) % leadStages.length), 6500)
    return () => clearInterval(t)
  }, [playing, setStage])

  const s = leadStages[stage]
  return (
    <div className="prod-demo" aria-label="Interactive example IntakeOS lead workflow">
      <div className="prod-demo-meta">
        <span><i /> ONE LEAD, CONNECTED</span>
        <span>Illustrative workflow</span>
      </div>
      <div className="prod-demo-stage" key={stage}>
        <div className="prod-thread">
          <span className="prod-avatar">{s.initials}</span>
          <div>{s.actor} <small>{s.actorMeta}</small></div>
        </div>
        <div className="prod-msg incoming">
          {s.message}
          <small>IntakeOS · just now</small>
        </div>
        <div className="prod-msg outgoing">
          {s.reply}<Check size={13} />
        </div>
        <div className="prod-sync">
          <span /><small>STATUS SYNCED</small><span />
        </div>
        <div className="prod-status">
          <span className="prod-status-disc" aria-hidden="true">✓</span>
          <div>
            <strong>{s.status}</strong>
            <p>{s.detail}</p>
          </div>
          <span className="prod-tiny">Firm</span>
        </div>
        <div className="prod-panel">
          <div className="prod-thread">
            <span className="prod-avatar square">IO</span>
            <div>{s.panelTitle} <small>{s.panelMeta}</small></div>
          </div>
          <p>{s.panelBody}</p>
          <div className="prod-panel-foot">
            <span className="prod-tag">Up to date</span>
            <span>Open lead ↗</span>
          </div>
        </div>
      </div>
      <div className="prod-demo-controls">
        <div className="prod-stage-buttons">
          {leadStages.map((x, i) => (
            <button
              key={x.label}
              type="button"
              className={stage === i ? 'active' : ''}
              onClick={() => { setStage(i); setPlaying(false) }}
              aria-pressed={stage === i}
            >
              <span>0{i + 1}</span>{x.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="prod-icon-button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause animation' : 'Play animation'}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  )
}

export default function IntakeOSPage() {
  const [tab, setTab] = useState<Tab>('builder')
  const [flowStage, setFlowStage] = useState(0)
  const [playing, setPlaying] = useState(true)
  const { openModal } = useDemoModal()
  const feature = features[tab]

  return (
    <>
      <div style={{ position: 'sticky', top: 0, zIndex: 200 }}>
        <AnnouncementBanner />
        <Nav />
      </div>
      <div className="dw io">
        <main id="main">
          <section className="io-hero">
            <div className="wrap">
              <div className="io-lockup">
                <Link href="/intakeos" aria-label="IntakeOS home" className="io-logo-link">
                  <Image
                    src="/images/intakeos-logo.png"
                    alt="IntakeOS"
                    width={200}
                    height={37}
                    className="io-logo"
                    unoptimized
                    priority
                  />
                </Link>
                <span className="io-label">BY CASE COMPASS</span>
              </div>
              <div className="io-headline">
                <h1>Legal case intake software <em>for plaintiff firms.</em></h1>
                <div>
                  <p>IntakeOS gives your team a case summary and a score based on your criteria. Connect prospects to a live agent and collect a signed retainer in the same session. Keep Filevine, Clio, Litify or Lead Docket.</p>
                  <button type="button" className="button" onClick={openModal}>
                    Book an IntakeOS demo <span aria-hidden="true">↗</span>
                  </button>
                  <a className="text-link" href="#compare">Compare intake workflows ↓</a>
                </div>
              </div>

              <div className="io-hero-split">
                <LeadFlowDemo
                  stage={flowStage}
                  setStage={setFlowStage}
                  playing={playing}
                  setPlaying={setPlaying}
                />
                <div className="io-hero-product">
                  <BrowserFrame url={`app.casecompass.io · ${leadStages[flowStage].label}`}>
                    <Image
                      src="/images/intake.png"
                      width={3452}
                      height={1826}
                      sizes="(max-width: 1100px) 100vw, (max-width: 1340px) 55vw, 712px"
                      alt="IntakeOS inbox showing leads, case details and intake management controls"
                    />
                  </BrowserFrame>
                </div>
              </div>
            </div>
          </section>

          <section className="io-journey wrap" id="workflow">
            <div className="dw-section-head">
              <div>
                <p className="eyebrow">HOW INTAKEOS WORKS</p>
                <h2>From first message<br /><em>to signed retainer.</em></h2>
              </div>
              <p>Follow a personal injury inquiry from a website chat to the case record your staff opens.</p>
            </div>
            <ol className="io-steps">
              {leadStages.map((s, i) => (
                <li
                  key={s.label}
                  className={flowStage === i ? 'is-active' : undefined}
                  onClick={() => { setFlowStage(i); setPlaying(false) }}
                  style={{ cursor: 'pointer' }}
                >
                  <span>0{i + 1} / {s.label === 'Sign' ? 'SIGN & SYNC' : s.label.toUpperCase()}</span>
                  <h3>{stepCopy[i].title}</h3>
                  <p>{stepCopy[i].body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="dw-workspace" id="workspace">
            <div className="wrap">
              <div className="dw-section-head">
                <div>
                  <p className="eyebrow">INSIDE INTAKEOS</p>
                  <h2>Build your intake flow.<br /><em>Review every lead.</em></h2>
                </div>
                <p>From the questions you ask<br />to the leads your team opens first.</p>
              </div>
              <div className="dw-tabs io-tabs" role="tablist" aria-label="IntakeOS product features">
                {([
                  { id: 'builder' as const, label: '01 / Intake builder' },
                  { id: 'scoring' as const, label: '02 / Waypoint' },
                  { id: 'timelines' as const, label: '03 / Timelines' },
                  { id: 'transfer' as const, label: '04 / Live transfer' },
                  { id: 'inbox' as const, label: '05 / Inbox' },
                  { id: 'analytics' as const, label: '06 / Analytics' },
                ]).map((t) => (
                  <button
                    key={t.id}
                    id={`tab-${t.id}`}
                    role="tab"
                    aria-selected={tab === t.id}
                    aria-controls={`view-${t.id}`}
                    tabIndex={tab === t.id ? 0 : -1}
                    onClick={() => setTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <article className="dw-feature" key={tab} id={`view-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
                <div className="dw-feature-copy">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                  <ul>
                    {feature.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  {feature.extra}
                </div>
                <ExpandableBrowserFrame
                  url="app.casecompass.io"
                  src={feature.img}
                  alt={feature.imgAlt}
                />
              </article>
            </div>
          </section>

          <section className="io-workforce wrap" aria-labelledby="io-workforce-heading">
            <div className="io-workforce-card">
              <div>
                <p className="eyebrow">AGENT WORKFORCE</p>
                <h2 id="io-workforce-heading">Your intake team, ready when the lead is.</h2>
                <p>
                  Live transfer inbox, RingCentral browser softphone or RingOut, Agent SOPs, speed-to-lead dashboards, and outbound callback queues — so agents pick up with context, hit SLAs, and keep every call on the lead record.
                </p>
                <ul className="io-workforce-chips" aria-label="Agent Workforce capabilities">
                  <li>Live Transfer Inbox</li>
                  <li>Softphone · RINGOUT</li>
                  <li>Speed Dashboard</li>
                  <li>Agent SOPs</li>
                  <li>Outbound Queue</li>
                  <li>Call recording · Whisper QA</li>
                </ul>
              </div>
              <Link className="button" href="/solutions/agent-platform">
                Explore Agent Workforce <span>↗</span>
              </Link>
            </div>
          </section>

          <section className="io-conversion">
            <div className="wrap io-conversion-grid">
              <div>
                <p className="eyebrow">THE SPACE BETWEEN INTEREST AND ENGAGEMENT</p>
                <h2>Don&apos;t let a good lead<br /><em>lose momentum.</em></h2>
                <p>Build the next action into the flow, whether that&apos;s a conversation now, a retainer to sign, or a follow-up when the time is right.</p>
                <button type="button" className="button" onClick={openModal}>
                  Walk through your workflow <span>↗</span>
                </button>
              </div>
              <div className="io-conversion-items">
                <article>
                  <span>01</span>
                  <div>
                    <h3>Connect while they&apos;re engaged.</h3>
                    <p>Live transfer brings qualified prospects to available staff with the intake context already captured.</p>
                  </div>
                </article>
                <article>
                  <span>02</span>
                  <div>
                    <h3>Make signing part of intake.</h3>
                    <p>Pre-fill the retainer from submitted information and collect an e-signature in the same session.</p>
                  </div>
                </article>
                <article>
                  <span>03</span>
                  <div>
                    <h3>Keep the door open.</h3>
                    <p>Schedule SMS and email nurture for prospects who need more time, with timing your firm controls.</p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="io-results wrap" id="results">
            <div className="dw-section-head">
              <div>
                <p className="eyebrow">PROGRESS YOU CAN MEASURE</p>
                <h2>Better intake.<br /><em>A stronger practice.</em></h2>
              </div>
              <Link className="quiet-link" href="/integrations">See supported integrations <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="metrics">
              <div>
                <span className="metric-label">STERN &amp; COHEN</span>
                <strong>75<span>%</span></strong>
                <p>Chat-to-client conversion</p>
              </div>
              <div>
                <span className="metric-label">MCCUNE LAW GROUP</span>
                <strong>70<span>%</span></strong>
                <p>Increase in conversions</p>
              </div>
              <div>
                <span className="metric-label">NATIONWIDE MASS TORT FIRM</span>
                <strong>90<span>%</span></strong>
                <p>Reduction in acquisition costs</p>
              </div>
            </div>
            <p className="results-note">Reported results from Case Compass legal-intake programs. Outcomes vary by implementation.</p>
            <div className="io-attribution">
              <h3>See where signed cases start.</h3>
              <p>Connect intake to its marketing source and follow the funnel through to engagement. Give your next campaign decision more than a lead count.</p>
            </div>
          </section>

          <section className="io-comparison" id="compare" aria-labelledby="compare-title">
            <div className="wrap">
              <p className="eyebrow">CHOOSING LEGAL INTAKE SOFTWARE</p>
              <h2 id="compare-title">IntakeOS, Lead Docket or Lawmatics?</h2>
              <p className="io-test">
                Give each vendor the same scenario. An injured driver starts a chat after hours,
                leaves out the treatment date and wants to speak to someone. Ask the vendor to
                show what the next agent sees, who owns the callback and which fields reach your case system.
              </p>
              <div className="io-options">
                <article>
                  <h3>IntakeOS by Case Compass</h3>
                  <p>
                    Your team can review a case while the prospect is still online.
                    See how <Link href="/solutions/waypoint">Waypoint scores the lead</Link> and how an
                    agent checks the transcript for missing details. If no agent is free, route the lead to a callback queue.
                  </p>
                </article>
                <article>
                  <h3>Lead Docket</h3>
                  <p>
                    <a href="https://www.leaddocket.com/features/">Lead Docket</a> offers intake forms,
                    lead tracking and automated follow-up. Already use it? Keep your pipeline there
                    and send qualified leads, intake details and Waypoint scores from IntakeOS.
                  </p>
                  <Link className="text-link" href="/compare/intakeos-vs-lead-docket">IntakeOS vs. Lead Docket →</Link>
                </article>
                <article>
                  <h3>Lawmatics</h3>
                  <p>
                    IntakeOS can replace <a href="https://www.lawmatics.com/client-intake/">Lawmatics</a> for
                    client intake. Run forms, scoring, automated texts and emails, and e-signatures in IntakeOS.
                    Give agents the transcript and a practice-specific script when a prospect asks for a call.
                  </p>
                  <Link className="text-link" href="/compare/intakeos-vs-lawmatics">IntakeOS vs. Lawmatics →</Link>
                </article>
              </div>
              <button type="button" className="button" onClick={openModal}>
                See the IntakeOS handoff live <span aria-hidden="true">↗</span>
              </button>
            </div>
          </section>

          <section className="dw-faq">
            <div className="wrap dw-faq-grid">
              <div>
                <p className="eyebrow">INTAKEOS FAQ</p>
                <h2>How IntakeOS fits<br /><em>your firm.</em></h2>
              </div>
              <div>
                {faqs.map(({ q, a }) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="dw-cta io-cta">
            <div className="wrap">
              <p className="eyebrow">THE NEXT CASE STARTS WITH A CONVERSATION</p>
              <h2>See a lead reach<br /><em>your case system.</em></h2>
              <div>
                <p>Tell us your practice area and the tools you use. We’ll walk through a sample case together.</p>
                <button type="button" className="button" onClick={openModal}>
                  Book an IntakeOS demo <span>↗</span>
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  )
}
