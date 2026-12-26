'use client'
import './torvana.css'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight, ArrowRight, Check, LockKeyhole,
  Pause, Play, Plus, Minus, FileText, CalendarDays,
  Smartphone, Bell, X, Wallet, BarChart3, ClipboardCheck,
} from 'lucide-react'
import DemoModal from '@/components/DemoModal'
import { trackEvent } from '@/lib/analytics'
import Footer from '@/components/Footer'
import Nav from '@/components/nav/Nav'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import { TORVANA_ENTITY, torvanaFaqs } from './torvanaContent'

const stages = [
  {
    label: 'Intake',
    title: 'Ready before arrival.',
    patient: 'Your intake link is ready. Complete your forms on your phone.',
    reply: 'All done. See you Thursday!',
    status: 'Intake completed',
    detail: 'History, consent and signature received.',
    attorney: 'Patient intake is complete.',
    time: '9:04 AM',
  },
  {
    label: 'Scheduling',
    title: 'Confirmed on both sides.',
    patient: 'Your appointment is confirmed for Thursday at 10:30 AM.',
    reply: 'Confirmed. Thank you!',
    status: 'Appointment confirmed',
    detail: 'Thursday · 10:30 AM · Imaging',
    attorney: 'Appointment confirmed. Your case is up to date.',
    time: '9:12 AM',
  },
  {
    label: 'Records',
    title: 'The next step, already moving.',
    patient: 'Your signed authorization is securely on file.',
    reply: 'One less thing to follow up on.',
    status: 'Records retrieved',
    detail: 'Authorized records added to the case.',
    attorney: 'Records and medical chronology are ready to review in the portal.',
    time: 'Next day',
  },
]

const modules = [
  {
    name: 'Mobile patient intake',
    short: 'A link. A passcode. Done.',
    copy: 'Patients complete health history, consent and e-signatures on their phone, before they arrive. No new password to remember.',
    icon: Smartphone,
    rows: ['One-time passcode verified', 'Health history completed', 'Consent signed'],
    tag: 'Patient view',
    label: 'You\'re ready for your visit.',
    note: 'Your forms have been received securely.',
  },
  {
    name: 'Scheduling & confirmation',
    short: 'One confirmation. Both sides informed.',
    copy: 'Your front desk confirms or cancels appointment requests. The referring firm sees the updated status automatically.',
    icon: CalendarDays,
    rows: ['Appointment requested', 'Front desk confirmed', 'Referring firm updated'],
    tag: 'Practice view',
    label: 'Thursday, 10:30 AM',
    note: 'Appointment confirmed · Imaging',
  },
  {
    name: 'Automated recall',
    short: 'Follow-up stays on the calendar.',
    copy: 'Set rules for annual scans and ongoing care. Timed SMS and portal reminders keep follow-up moving without a separate tracking sheet.',
    icon: Bell,
    rows: ['Annual recall rule set', 'Reminder scheduled', 'Patient notified'],
    tag: 'Recall workflow',
    label: 'Time for your next visit.',
    note: 'Annual low-dose CT · Example reminder',
  },
  {
    name: 'Referring attorney portal',
    short: 'The answer is already in the portal.',
    copy: 'Give each referring firm a dedicated view of its own cases: intake, appointments, records and lien status. Your front desk gets fewer status calls.',
    icon: LockKeyhole,
    rows: ['Intake complete', 'Appointment confirmed', 'Records available', 'Lien status: open'],
    tag: 'Referring firm view',
    label: 'Every case. A clear next step.',
    note: 'Access scoped to this firm\'s referrals.',
  },
  {
    name: 'Medical chronology',
    short: 'A timeline that arrives with the records.',
    copy: 'A structured, attorney-readable chronology accompanies the retrieved records. The legal team can review the timeline alongside its source material.',
    icon: FileText,
    rows: ['Records organized', 'Chronology generated', 'Ready for attorney review'],
    tag: 'Attorney view',
    label: 'The story, in order.',
    note: 'Chronology delivered · Ready for review',
  },
  {
    name: 'Referral review',
    short: 'Every referral gets a decision.',
    copy: 'Hold each new referral until someone accepts it, or let an automatic score accept the strong ones. Nothing is declined automatically, and an accepted patient can be sent an intake form.',
    icon: ClipboardCheck,
    rows: ['Referral received', 'Waiting for review', 'Accepted by your team', 'Intake form sent'],
    tag: 'Staff view',
    label: 'Nothing waits by accident.',
    note: 'Strong referrals can be accepted on their own.',
  },
  {
    name: 'Funder portal',
    short: 'Funders see their own cases.',
    copy: 'Give each funder a login scoped to the cases it paid for. Show its advances and forgiveness dates, choose whether patient names appear, and limit it to particular locations or providers.',
    icon: Wallet,
    rows: ['Funder login active', 'Limited to one location', 'Advances and forgiveness dates', 'Balance and charges shown'],
    tag: 'Funder view',
    label: 'Every case it funded. Nothing more.',
    note: 'Scoped to this funder\'s cases.',
  },
  {
    name: 'Reports and analytics',
    short: 'The money, in numbers you can run.',
    copy: 'Accounts receivable, settlements by location, a post-treatment queue and entity roll-ups. Run standard reports or build your own, download CSV, email a schedule to staff, or share a report to a funder or attorney portal once an admin approves it.',
    icon: BarChart3,
    rows: ['Accounts receivable run', 'Post-treatment queue reviewed', 'Shared to funder portal', 'Admin approval recorded'],
    tag: 'Reports',
    label: 'Charged, paid, and still owed.',
    note: 'Same numbers on screen and in the CSV.',
  },
]

type Feature = {
  label: string
  title: string
  copy: string
  points: string[]
  url: string
  src: string
  alt: string
}

const featureGroups: { eyebrow: string; title: string; intro: string; features: Feature[] }[] = [
  {
    eyebrow: 'Run the practice',
    title: 'Every referral, patient and visit in one place.',
    intro: 'Your front desk and care team work from the same screens, from the first referral to the last visit.',
    features: [
      {
        label: 'Referral review',
        title: 'Review each referral once.',
        copy: 'Referrals from attorneys wait in one queue with a Waypoint score and the attorney’s own note. Accept with a click and the patient gets their intake form while the attorney is told.',
        points: [
          'Set the score where referrals are accepted automatically',
          'Nothing is ever declined automatically',
          'Declines always carry a reason',
        ],
        url: 'yourpractice.example/staff/referral-review',
        src: '/images/torvana-referral-review.png',
        alt: 'Torvana — Referral review queue with Waypoint scores, attorney notes, and accept and decline buttons',
      },
      {
        label: 'Patient list',
        title: 'Find any patient in seconds.',
        copy: 'Search by name, phone, email or birthday. Narrow by case type, status, referring attorney, appointment or date added, or jump straight to a letter.',
        points: [
          'Status and sub-status on every row',
          'Referring firm and attorney shown beside each patient',
          'Next appointment and last visit at a glance',
        ],
        url: 'yourpractice.example/staff/patients',
        src: '/images/torvana-staff-patients.png',
        alt: 'Torvana — Patient list with search, filters, a letter index, and status, referrer and appointment columns',
      },
      {
        label: 'Patient profile',
        title: 'One profile for the whole case.',
        copy: 'Waypoint AI scores every referred patient against your practice’s own criteria, and strong referrals are accepted into the practice automatically. The profile shows that score with its summary, strengths and red flags, the full status history, and the patient’s intake answers side by side.',
        points: [
          'Waypoint AI scoring drives auto-acceptance into your practice',
          'Overview, activity and communications, finance, records and files',
          'Every status change recorded, with where it came from',
        ],
        url: 'yourpractice.example/staff/patients/profile',
        src: '/images/torvana-patient-profile.png',
        alt: 'Torvana — Patient profile with Waypoint lead score, AI summary and the patient’s intake answers',
      },
      {
        label: 'Communications',
        title: 'Every message with a patient, in one thread.',
        copy: 'Email, text, portal messages, phone calls and team notes with a patient live together. The Waiting tab shows who needs an answer, so nothing a patient sends is missed.',
        points: [
          'Waiting and All views, with unread counts',
          'Sent and received messages color-coded in one conversation',
          'Patient email replies land back in the same thread',
        ],
        url: 'yourpractice.example/staff/communications',
        src: '/images/torvana-communications.png',
        alt: 'Torvana — Communications page with a waiting list of patients and a conversation combining texts and emails',
      },
      {
        label: 'Scheduling',
        title: 'Scheduling that lands in your system.',
        copy: 'Confirm a visit in Torvana and push it into your current PACS, RIS or EHR over HL7 SIU or FHIR. Your schedule stays in one place, and staff never book the same visit twice.',
        points: [
          'HL7 SIU scheduling messages for new, rescheduled and cancelled visits',
          'FHIR where your system supports it',
          'Works with the PACS, RIS or EHR you already run',
        ],
        url: 'yourpractice.example/staff/appointments',
        src: '/images/torvana-appointments.png',
        alt: 'Torvana — Weekly appointment board with a color-coded visit for each patient at each location',
      },
    ],
  },
  {
    eyebrow: 'Know the money',
    title: 'Charged, paid, advanced and still owed.',
    intro: 'Finance lives on each case and rolls up into reports you can send to funders and finance leads.',
    features: [
      {
        label: 'Case finance',
        title: 'Finance on every case.',
        copy: 'Charges by provider and visit, what has been paid and adjusted, the balance, the lien, and the settlement, all on the patient’s own page.',
        points: [
          'Charges, funding advances, lien and settlement together',
          'Balance updates as payments and adjustments are recorded',
          'Lien letters signed in Torvana attach to the lien',
        ],
        url: 'yourpractice.example/staff/patients/finance',
        src: '/images/torvana-patient-finance.png',
        alt: 'Torvana — Patient finance panel with charges, paid, adjusted and balance totals, funding, lien and settlement',
      },
      {
        label: 'Receivables',
        title: 'Receivables by funder and status.',
        copy: 'Charged, paid, adjusted and still owed, grouped by funder and case status, with the advances owed for each funder. Download the same numbers as CSV.',
        points: [
          'Totals by funder and by case status',
          'Hover charts for exact figures',
          'Schedule it to land in your inbox daily, weekly or monthly',
        ],
        url: 'yourpractice.example/staff/reports',
        src: '/images/torvana-reports-receivable.png',
        alt: 'Torvana — Accounts receivable report with case balance by status and totals by funder',
      },
      {
        label: 'Settlements',
        title: 'Settlements by location.',
        copy: 'Cases, settlement rate, charged, settled, reductions and money received at each location, so you can see which sites are collecting.',
        points: [
          'Compare locations, providers or entities',
          'Reductions shown next to what was received',
          'Build your own version with the report builder',
        ],
        url: 'yourpractice.example/staff/reports',
        src: '/images/torvana-reports-settlements.png',
        alt: 'Torvana — Settlements by location report with settlement rate, reductions and amounts received',
      },
      {
        label: 'Post-treatment queue',
        title: 'Nothing sits unsettled and unnoticed.',
        copy: 'Patients who finished treatment with nothing settled yet, longest waiting first, with the lien status and funder for each. You choose which statuses count.',
        points: [
          'Longest-waiting cases at the top',
          'Lien status and funder beside every patient',
          'Stale-case thresholds you control',
        ],
        url: 'yourpractice.example/staff/reports',
        src: '/images/torvana-reports-queue.png',
        alt: 'Torvana — Post-treatment queue of patients who finished treatment with nothing settled, longest waiting first',
      },
    ],
  },
  {
    eyebrow: 'Keep partners in the loop',
    title: 'Funders and attorneys see what you choose to show them.',
    intro: 'Each partner gets their own login and their own view, so updates stop going through your front desk.',
    features: [
      {
        label: 'Funders',
        title: 'A login for every funder.',
        copy: 'Give each funder its own login, limit it to the locations or providers it pays for, and choose exactly what it can see.',
        points: [
          'Limit by location or provider',
          'Show or hide patient name, status, charges, advances, settlement and lien',
          'Invite funders and change their access at any time',
        ],
        url: 'yourpractice.example/staff/funders',
        src: '/images/torvana-staff-funders.png',
        alt: 'Torvana — Funders page with funder logins, location and provider limits, and visibility settings',
      },
      {
        label: 'Funder portal',
        title: 'Funders answer their own questions.',
        copy: 'A funder sees only the cases shared with it: status, charges, balance and advances, with totals across the top. It can also see its cases by location and by provider.',
        points: [
          'Totals for charged, balance and advanced',
          'Case detail with charges, advances, settlement and lien',
          'Reports you choose to share',
        ],
        url: 'yourpractice.example/funder/cases',
        src: '/images/torvana-funder-cases.png',
        alt: 'Torvana — Funder portal listing the cases shared with a funder, with charged and balance totals',
      },
      {
        label: 'Attorney portal',
        title: 'Attorneys get records without calling.',
        copy: 'Referring attorneys see their referred patients and each patient’s status. When records are delivered, they download the chronology, itemized bill and complete packet from one page.',
        points: [
          'Firm-wide view, or just my patients',
          'Referral, intake, appointment and records on one page',
          'Chronology, itemized bill and complete packet as PDFs',
        ],
        url: 'yourpractice.example/attorney/patients',
        src: '/images/torvana-attorney-records.png',
        alt: 'Torvana — Referring attorney view of a patient with delivered medical records and chronology downloads',
      },
    ],
  },
]

function Brand({ white = false }: { white?: boolean }) {
  return (
    <a className="tv-brand" href="#top" aria-label="Torvana home">
      <Image
        src="/images/Torvana-Illustrator-Master.svg"
        alt="Torvana — Powered by Case Compass"
        width={200}
        height={48}
        unoptimized
        placeholder="empty"
        style={{ width: 'auto', height: white ? '36px' : '40px', filter: white ? 'brightness(0) invert(1)' : 'none' }}
      />
    </a>
  )
}

function ReferralDemo() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(true)
  useEffect(() => {
    if (!playing || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return
    const t = setInterval(() => setStage(s => (s + 1) % 3), 6500)
    return () => clearInterval(t)
  }, [playing])
  const s = stages[stage]
  return (
    <div className="tv-referral-demo" aria-label="Interactive example referral workflow">
      <div className="tv-demo-meta">
        <span><i /> ONE REFERRAL, CONNECTED</span>
        <span>Illustrative workflow</span>
      </div>
      <div className="tv-demo-stage" key={stage}>
        <div>
          <div className="tv-thread-label">
            <span className="tv-avatar">JD</span>
            <div>Patient <small>Secure intake · SMS reminders</small></div>
          </div>
          <div className="tv-message incoming">
            {s.patient}
            <small>Torvana · {s.time}</small>
          </div>
          <div className="tv-message outgoing">
            {s.reply}<Check size={13} />
          </div>
        </div>
        <div className="tv-sync-line">
          <span /><small>STATUS SYNCED</small><span />
        </div>
        <div className="tv-practice-update">
          <span className="tv-check-disc"><Check size={18} /></span>
          <div>
            <strong>{s.status}</strong>
            <p>{s.detail}</p>
          </div>
          <span className="tv-tiny-label">Practice</span>
        </div>
        <div className="tv-attorney-message">
          <div className="tv-thread-label">
            <span className="tv-avatar firm">HL</span>
            <div>Referring firm <small>Case #1048 · Example case</small></div>
            <LockKeyhole size={15} />
          </div>
          <p>{s.attorney}</p>
          <div className="tv-case-bottom">
            <span className="tv-status-tag"><Check size={12} /> Up to date</span>
            <span>View case <ArrowUpRight size={14} /></span>
          </div>
        </div>
      </div>
      <div className="tv-demo-controls">
        <div className="tv-stage-buttons">
          {stages.map((x, i) => (
            <button
              key={x.label}
              className={stage === i ? 'active' : ''}
              onClick={() => { setStage(i); setPlaying(false) }}
              aria-pressed={stage === i}
            >
              <span>0{i + 1}</span>{x.label}
            </button>
          ))}
        </div>
        <button className="tv-icon-button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause animation' : 'Play animation'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  )
}

export default function TorvanaPage() {
  const [activeModule, setActiveModule] = useState(3)
  const [compareMode, setCompareMode] = useState<'before' | 'connected'>('connected')
  const [workflowStage, setWorkflowStage] = useState(0)
  const [flowStep, setFlowStep] = useState(0)
  const [showScheduler, setShowScheduler] = useState(false)
  const [briefSent, setBriefSent] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [practice, setPractice] = useState('')
  const [challenge, setChallenge] = useState('')
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [downloaded, setDownloaded] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [faqOpen, setFaqOpen] = useState<number | null>(null)
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  useEffect(() => {
    const handler = () => setModalOpen(true)
    window.addEventListener('torvana:open-modal', handler)
    return () => window.removeEventListener('torvana:open-modal', handler)
  }, [])

  useEffect(() => {
    if (compareMode !== 'connected') return
    const t = setInterval(() => setWorkflowStage(s => (s + 1) % 3), 4000)
    return () => clearInterval(t)
  }, [compareMode])

  useEffect(() => {
    const t = setInterval(() => setFlowStep(s => (s + 1) % 4), 2200)
    return () => clearInterval(t)
  }, [])

  const ws = stages[workflowStage]

  async function download() {
    if (!contactName || !contactEmail || !contactPhone || !practice) {
      setSubmitError('Please fill in your name, email, phone and practice name.')
      return
    }
    setSubmitError('')
    setSubmitting(true)
    let accepted = false
    try {
      const response = await fetch('/api/torvana-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          phone: contactPhone,
          practiceName: practice,
          challenge,
        }),
      })
      accepted = response.ok && (await response.json()).success === true
    } catch {
      // A visitor can still read the brief when notification delivery fails.
    }
    setBriefSent(accepted)
    trackEvent(accepted ? 'brief_request_sent' : 'brief_request_failed', { product: 'torvana' })
    const a = document.createElement('a')
    a.href = 'https://p9ymirxlwqlorquv.public.blob.vercel-storage.com/torvana-case-compass-brief.pdf'
    a.download = 'torvana-case-compass-brief.pdf'
    a.target = '_blank'
    a.click()
    trackEvent('brief_download_click', { product: 'torvana' })
    setDownloaded(true)
    setSubmitting(false)
  }

  const mod = modules[activeModule]

  return (
    <>
      <div style={{ position: 'sticky', top: 0, zIndex: 200 }}>
        <AnnouncementBanner />
        <Nav />
      </div>
      <div className="tv-root">
      <a className="tv-skip" href="#main">Skip to content</a>

      <main id="main">

        {/* Hero */}
        <div className="tv-hero-section">
        <section className="tv-hero tv-shell" id="top">
          <div className="tv-hero-copy" style={{ alignSelf: 'flex-start', paddingTop: '8px' }}>
            <div style={{ marginBottom: '16px', marginTop: '-40px' }}>
              <Image
                src="/images/Torvana-Illustrator-Master.svg"
                alt="Torvana"
                width={600}
                height={144}
                loading="eager"
                fetchPriority="high"
                unoptimized
                placeholder="empty"
                style={{ width: 'auto', height: '200px' }}
              />
            </div>
            
            <h1>The referral moves.<br /><em>Everyone knows.</em></h1>
            <p className="tv-hero-lede tv-entity">
              {TORVANA_ENTITY}
            </p>
            <p className="tv-hero-lede" style={{ marginTop: '12px', fontSize: '15px', color: '#7a768f' }}>
              Connect patients, your practice, the attorneys who refer to you, and the funders who advance their care — imaging centers, orthopedics, surgery centers, and pain management in the PI referral loop.
            </p>
            <div className="tv-hero-actions">
              <button className="tv-btn-primary" onClick={() => setModalOpen(true)}>
                Let&apos;s talk about your practice <ArrowUpRight size={19} />
              </button>
              <a className="tv-text-link" href="#workflow">
                Follow a referral <ArrowRight size={17} />
              </a>
            </div>
            <div className="tv-hero-proof">
              <LockKeyhole size={14} />
              <span>HIPAA-compliant workflows</span>
              <b>·</b>
              <span>Alongside your existing systems</span>
            </div>
          </div>
          <ReferralDemo />
        </section>
        </div>

        {/* Specialties */}
        <div className="tv-shell">
          <div className="tv-specialties" aria-label="Built for specialty care: imaging centers, orthopedics, surgery centers, pain management, and spine clinics">
            <span>BUILT AROUND<br />SPECIALTY CARE</span>
            <div>Imaging centers</div>
            <div>Orthopedics</div>
            <div>Surgery centers</div>
            <div>Pain management</div>
            <div>Spine clinics</div>
          </div>
        </div>

        {/* Workflow */}
        <section className="tv-workflow-section" id="workflow">
          <div className="tv-shell">
            <div className="tv-section-top">
              <span className="tv-eyebrow light">01 / THE HANDOFF</span>
              <span className="tv-section-aside">Fewer interruptions. More visibility.</span>
            </div>
            <div className="tv-workflow-grid">
              <div>
                <h2>A status update<br />shouldn&apos;t take<br /><em>a phone call.</em></h2>
                <p>When information stops, everyone starts chasing. Torvana turns the handoff into a shared, visible next step.</p>
                <div className="tv-compare-tabs">
                  <div className="tv-tab-list" role="tablist">
                    <button
                      role="tab"
                      className={`tv-tab-trigger${compareMode === 'before' ? ' active' : ''}`}
                      onClick={() => setCompareMode('before')}
                      aria-selected={compareMode === 'before'}
                    >
                      The usual back-and-forth
                    </button>
                    <button
                      role="tab"
                      className={`tv-tab-trigger${compareMode === 'connected' ? ' active' : ''}`}
                      onClick={() => setCompareMode('connected')}
                      aria-selected={compareMode === 'connected'}
                    >
                      With Torvana
                    </button>
                  </div>
                  <p className="tv-compare-caption">
                    {compareMode === 'before'
                      ? 'Separate conversations. The same unanswered question.'
                      : 'One update from the practice. Visibility for the referring firm.'}
                  </p>
                </div>
              </div>
              <div className={`tv-conversation${compareMode === 'connected' ? ' tv-connected' : ''}`} key={compareMode}>
                {compareMode === 'before' ? (
                  <>
                    <div className="tv-conversation-head"><span className="tv-activity-dot" /> THE STATUS CHASE</div>
                    <div className="tv-bubble b1"><small>REFERRING FIRM</small>&ldquo;Has our client been scheduled?&rdquo;</div>
                    <div className="tv-bubble b2"><small>FRONT DESK</small>&ldquo;Let me check and call you back.&rdquo;</div>
                    <div className="tv-bubble b3"><small>REFERRING FIRM · LATER</small>&ldquo;Just following up on the records…&rdquo;</div>
                    <div className="tv-conversation-note">Another call. Another interruption.</div>
                  </>
                ) : (
                  <>
                    <div className="tv-conversation-head"><span className="tv-activity-dot" /> THE CONNECTED HANDOFF</div>
                    <div className="tv-workflow-stage-pills">
                      {stages.map((x, i) => (
                        <button
                          key={x.label}
                          className={`tv-stage-pill${workflowStage === i ? ' active' : ''}`}
                          onClick={() => { setWorkflowStage(i) }}
                        >
                          <span>{i + 1}</span>{x.label}
                        </button>
                      ))}
                    </div>
                    <div className="tv-bubble tv-b1" key={`b1-${workflowStage}`}>
                      <small>PRACTICE</small>
                      <Check size={17} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: 6 }} />
                      {ws.status}
                    </div>
                    <div className="tv-connection-pulse"><span /><span /><span /></div>
                    <div className="tv-bubble tv-b2" key={`b2-${workflowStage}`}>
                      <small>REFERRING ATTORNEY PORTAL</small>
                      {ws.attorney}
                      <div className="tv-mini-row"><span>Status</span><strong>Up to date <Check size={14} /></strong></div>
                      <div className="tv-mini-row"><span>Stage</span><strong>{ws.label}</strong></div>
                    </div>
                    <div className="tv-conversation-note"><LockKeyhole size={14} /> Each firm sees only its own cases.</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Custom Intake Portal section */}
        <section className="tv-intake-showcase tv-shell">
          <div className="tv-intake-showcase-inner">
            <div className="tv-intake-showcase-copy">
              <span className="tv-eyebrow"><span />Your brand. Your portal.</span>
              <h2>Intake that looks like<br /><em>your practice.</em></h2>
              <p>Torvana builds a branded intake experience for your imaging center or specialty practice — your logo, your colors, your exam types. It can be embedded on your practice website, shared as a direct link, or sent to patients via text. Patients complete their health history, exam details and sign HIPAA authorization before they walk in. No app, no account, no paper.</p>
              <ul className="tv-intake-bullets">
                <li><Check size={14} /> Works in any browser — phone, tablet, or desktop</li>
                <li><Check size={14} /> Exam type, body region, implant screening captured</li>
                <li><Check size={14} /> HIPAA authorization signed and stored</li>
                <li><Check size={14} /> Appointment confirmation writes back to your scheduler</li>
              </ul>
            </div>
            <div className="tv-browser-frame tv-intake-showcase-frame" style={{ cursor: 'zoom-in' }} onClick={() => setLightboxSrc('/images/torvana-intake-portal.png')}>
              <div className="tv-browser-bar">
                <div className="tv-browser-dots"><span /><span /><span /></div>
                <div className="tv-browser-url"><span className="tv-browser-url-dot" />rochesterimageassociates.com</div>
              </div>
              <Image
                src="/images/torvana-intake-portal.png"
                alt="Branded patient intake portal — Rochester Image Associates"
                width={3456}
                height={1846}
                sizes="(max-width: 640px) 100vw, 600px"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </section>

        {/* Feature showcase */}
        <section className="tv-features" id="features">
          <div className="tv-shell">
            <p className="tv-screenshot-label">The platform in action</p>
            {featureGroups.map((group) => (
              <div className="tv-feature-group" key={group.eyebrow}>
                <div className="tv-feature-group-head">
                  <span className="tv-eyebrow"><span />{group.eyebrow.toUpperCase()}</span>
                  <h2>{group.title}</h2>
                  <p>{group.intro}</p>
                </div>
                {group.features.map((f, i) => (
                  <article className={`tv-feature${i % 2 === 1 ? ' tv-feature-flip' : ''}`} key={f.label}>
                    <div className="tv-feature-copy">
                      <span className="tv-feature-tag">{f.label}</span>
                      <h3>{f.title}</h3>
                      <p>{f.copy}</p>
                      <ul className="tv-intake-bullets">
                        {f.points.map((pt) => (
                          <li key={pt}><Check size={14} /> {pt}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="tv-browser-frame tv-feature-frame" style={{ cursor: 'zoom-in' }} onClick={() => setLightboxSrc(f.src)}>
                      <div className="tv-browser-bar">
                        <div className="tv-browser-dots"><span /><span /><span /></div>
                        <div className="tv-browser-url"><span className="tv-browser-url-dot" />{f.url}</div>
                      </div>
                      <img src={f.src} alt={f.alt} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Platform */}
        <section className="tv-platform tv-shell" id="platform">
          <div className="tv-section-top">
            <span className="tv-eyebrow">02 / THE PLATFORM</span>
            <span className="tv-section-aside">Eight modules. One connected workflow.</span>
          </div>
          <div className="tv-section-heading">
            <h2>Every step has<br /><em>somewhere to go.</em></h2>
            <p>From intake to chronology, each completed task moves the next one forward.</p>
          </div>
          <div className="tv-module-tabs">
            <div className="tv-module-list" role="tablist">
              {modules.map((m, i) => (
                <button
                  key={m.name}
                  role="tab"
                  className={`tv-module-trigger${activeModule === i ? ' active' : ''}`}
                  onClick={() => setActiveModule(i)}
                  aria-selected={activeModule === i}
                >
                  <span className="tv-module-number">0{i + 1}</span>
                  <span>{m.name}</span>
                  <span className="tv-module-plus">
                    {activeModule === i ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
              ))}
            </div>
            <div className="tv-module-panels">
              <div className="tv-module-content" key={activeModule}>
                <div className="tv-module-copy">
                  <mod.icon size={24} strokeWidth={1.4} />
                  <h3>{mod.short}</h3>
                  <p>{mod.copy}</p>
                </div>
                <div className="tv-module-ui">
                  <div className="tv-ui-top">
                    <span>{mod.tag}</span>
                    <span>EXAMPLE</span>
                  </div>
                  <h4>{mod.label}</h4>
                  <p>{mod.note}</p>
                  <div className="tv-module-rows">
                    {mod.rows.map((r, j) => (
                      <div
                        className="tv-module-row"
                        key={r}
                        style={{ animationDelay: `${j * 100}ms` }}
                      >
                        <span><Check size={14} /></span>
                        {r}
                        {j === mod.rows.length - 1 && <small>Current</small>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fit */}
        <section className="tv-fit-section" id="fit">
          <div className="tv-shell">
            <div className="tv-section-top">
              <span className="tv-eyebrow">03 / YOUR PRACTICE, CONNECTED</span>
            </div>
            <div className="tv-fit-grid">
              <div>
                <h2>Your relationships.<br /><em>Your workflow.</em></h2>
                <p>A branded portal for the practice you&apos;ve built, shaped around the referral relationships you already have.</p>
              </div>
              <div className="tv-principles">
                <article>
                  <span>01</span>
                  <div>
                    <h3>The portal belongs to your practice.</h3>
                    <p>Your branding, your referring firms, your cases. No referral marketplace or network-access model.</p>
                  </div>
                </article>
                <article>
                  <span>02</span>
                  <div>
                    <h3>Built with both sides in mind.</h3>
                    <p>Experience in patient intake and referral infrastructure, alongside case tracking for plaintiff-side law firms.</p>
                  </div>
                </article>
                <article>
                  <span>03</span>
                  <div>
                    <h3>Your core systems stay in place.</h3>
                    <p>Torvana runs alongside your PACS, RIS or EHR. Integration is scoped around your practice&apos;s setup.</p>
                  </div>
                </article>
              </div>
            </div>
            <div className="tv-referral-network-link">
              <div>
                <p className="tv-eyebrow">REFERRAL NETWORK</p>
                <h3>When referring firms need a two-way loop.</h3>
                <p>Torvana keeps each referring attorney current on intake, appointments and records. For co-counsel agreements, outbound referrals and fee tracking across partner firms, the same Referral Network layer powers IntakeOS and Torvana.</p>
              </div>
              <Link className="tv-btn-outline" href="/solutions/referrals">
                Explore Referral Network <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="tv-flow-diagram">
              <div className="tv-flow-diagram-label">HOW IT WORKS — ONE LOOP AROUND THE VISIT</div>
              <div className="tv-flow-row">

                {/* Left: Referral Sources */}
                <div className="tv-flow-side-box">
                  <div className="tv-flow-box-title">REFERRAL SOURCES</div>
                  <ul className="tv-flow-list">
                    <li>Attorney firms</li>
                    <li>Referring providers</li>
                    <li>Case &amp; records status</li>
                  </ul>
                </div>

                {/* Left arrows */}
                <div className="tv-flow-arrows-col">
                  <div className={`tv-flow-arrow right${flowStep === 0 ? ' active' : ''}`}>
                    <span className="tv-arrow-label">Refers patient</span>
                    <div className="tv-arrow-track"><span className="tv-arrow-dot" /><span className="tv-arrow-tip right" /></div>
                  </div>
                  <div className={`tv-flow-arrow left${flowStep === 3 ? ' active' : ''}`}>
                    <div className="tv-arrow-track"><span className="tv-arrow-tip left" /><span className="tv-arrow-dot" /></div>
                    <span className="tv-arrow-label">Chronology + status</span>
                  </div>
                </div>

                {/* Center: Torvana */}
                <div className="tv-flow-center-box">
                  <div className="tv-flow-center-logo">
                    <Image src="/images/Torvana-Illustrator-Master.svg" alt="Torvana" width={280} height={68} unoptimized placeholder="empty" style={{ width: 'auto', height: '56px', filter: 'brightness(0) invert(1)' }} />
                  </div>
                  <div className="tv-flow-modules-grid">
                    {[
                      { name: 'Referral Portal', step: 0 },
                      { name: 'Intake Chatbot', step: 0 },
                      { name: 'HIPAA Auth + E-Sign', step: null },
                      { name: 'Scheduling + Recall', step: 1 },
                      { name: 'Record Retrieval', step: 2 },
                      { name: 'AI Chronology', step: 3 },
                    ].map(m => (
                      <div key={m.name} className={`tv-flow-module${flowStep === m.step ? ' active' : ''}`}>
                        {m.name}
                      </div>
                    ))}
                  </div>
                  <div className="tv-flow-center-note">Writes back to your scheduling system, PACS, or RIS — nothing gets replaced</div>
                </div>

                {/* Right arrows */}
                <div className="tv-flow-arrows-col">
                  <div className={`tv-flow-arrow right${flowStep === 1 ? ' active' : ''}`}>
                    <span className="tv-arrow-label">Books + intakes</span>
                    <div className="tv-arrow-track"><span className="tv-arrow-dot" /><span className="tv-arrow-tip right" /></div>
                  </div>
                  <div className={`tv-flow-arrow left${flowStep === 2 ? ' active' : ''}`}>
                    <div className="tv-arrow-track"><span className="tv-arrow-tip left" /><span className="tv-arrow-dot" /></div>
                    <span className="tv-arrow-label">Sends records</span>
                  </div>
                </div>

                {/* Right: Your Center */}
                <div className="tv-flow-side-box">
                  <div className="tv-flow-box-title">YOUR CENTER</div>
                  <ul className="tv-flow-list">
                    <li>Patient intake</li>
                    <li>Scheduling system</li>
                    <li>Follow-up recall</li>
                    <li>Medical records</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="tv-faq-section tv-shell">
          <div className="tv-faq-grid">
            <div className="tv-faq-grid-aside">
              <span className="tv-eyebrow" style={{ marginBottom: '20px' }}><span />Common questions</span>
              <h2>Everything you<br /><em>want to know.</em></h2>
              <p>Straight answers about how Torvana works, who it&apos;s built for, and what implementation actually looks like.</p>
            </div>
            <div className="tv-faq-list">
              {torvanaFaqs.map(({ q, a }, i) => (
                <div key={q} className="tv-faq-item">
                  <button
                    className="tv-faq-trigger"
                    aria-expanded={faqOpen === i}
                    aria-controls={`tv-answer-${i}`}
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  >
                    {q}
                    <Plus size={18} />
                  </button>
                  <p id={`tv-answer-${i}`} className="tv-faq-answer" hidden={faqOpen !== i}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="tv-contact tv-shell" id="contact">
          <span className="tv-eyebrow">LET&apos;S LOOK AT YOUR WORKFLOW</span>
          <div>
            <h2>Less chasing.<br /><em>More moving forward.</em></h2>
            <div>
              <p>Bring your referral volume, your current systems and the handoffs that slow your team down. We&apos;ll start there.</p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button className="tv-btn-primary" onClick={() => setModalOpen(true)}>
                  Let&apos;s talk about your practice <ArrowUpRight size={19} />
                </button>
                <button
                  type="button"
                  onClick={() => setShowScheduler(true)}
                  className="tv-btn-outline"
                >
                  Book a demo <ArrowUpRight size={17} />
                </button>
              </div>
              <small>A conversation built around your practice.</small>
            </div>
          </div>
        </section>

      </main>

        {/* Lightbox */}
        {lightboxSrc && (
          <div
            onClick={() => setLightboxSrc(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(0,0,0,0.88)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'zoom-out', padding: '24px',
            }}
          >
            <img
              src={lightboxSrc}
              alt=""
              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '6px' }}
            />
            <button
              onClick={() => setLightboxSrc(null)}
              aria-label="Close"
              style={{
                position: 'absolute', top: '16px', right: '20px',
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#fff', opacity: 0.7, lineHeight: 1,
              }}
            >
              <X size={28} />
            </button>
          </div>
        )}

        <DemoModal isOpen={showScheduler} onClose={() => setShowScheduler(false)} product="torvana" />
        {/* Walkthrough modal */}
      {modalOpen && (
        <div className="tv-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="tv-modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal aria-labelledby="tv-modal-title">
            <button className="tv-modal-close" onClick={() => setModalOpen(false)} aria-label="Close">
              <X size={18} />
            </button>

            {downloaded ? (
              <>
                <div style={{ textAlign: 'center', padding: '16px 0 8px' }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #504ce2, #8b87f0)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <Check size={24} color="#fff" />
                  </div>
                  <span className="tv-eyebrow" style={{ justifyContent: 'center', marginBottom: '14px' }}>Brief downloaded</span>
                  <h2 className="tv-modal-title" id="tv-modal-title" style={{ marginBottom: '14px' }}>{briefSent ? 'We’ll be in touch.' : 'Your brief is ready.'}</h2>
                  <p className="tv-modal-desc" style={{ marginBottom: '24px' }}>
                    {briefSent ? 'Your brief is downloading now. Someone from our team will reach out, usually within one business day.' : 'Your brief is downloading, but your contact request did not go through. Book a demo below to reach our team.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => { setModalOpen(false); setShowScheduler(true) }}
                    className="tv-btn-primary"
                    style={{ width: '100%', justifyContent: 'center', display: 'flex', marginBottom: '12px', textDecoration: 'none' }}
                  >
                    Book a demo now <ArrowUpRight size={17} />
                  </button>
                  <button className="tv-btn-ghost" onClick={() => setModalOpen(false)} style={{ width: '100%', justifyContent: 'center' }}>
                    {briefSent ? 'I’ll wait for your call' : 'Close'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <span className="tv-eyebrow">YOUR PRACTICE, IN FOCUS</span>
                <h2 className="tv-modal-title" id="tv-modal-title">Start with the handoffs.</h2>
                <p className="tv-modal-desc">Prepare a short brief for your Torvana walkthrough. We&apos;ll follow up after you download.</p>
                <label>
                  Your name
                  <input value={contactName} onChange={e => setContactName(e.target.value)} placeholder="First and last name" />
                </label>
                <label>
                  Email
                  <input type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="you@yourpractice.com" />
                </label>
                <label>
                  Phone
                  <input type="tel" value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="(555) 000-0000" />
                </label>
                <label>
                  Practice name
                  <input value={practice} onChange={e => setPractice(e.target.value)} placeholder="Your practice" />
                </label>
                <label>
                  Where does the workflow slow down?
                  <textarea value={challenge} onChange={e => setChallenge(e.target.value)} placeholder="For example: intake completion, attorney status calls, records retrieval…" rows={3} />
                </label>
                {submitError && <p style={{ color: '#dc2626', fontSize: '13px', margin: '0 0 8px' }}>{submitError}</p>}
                <button className="tv-btn-primary" onClick={download} disabled={submitting}>
                  {submitting ? 'Sending…' : 'Download walkthrough brief'} {!submitting && <ArrowRight size={17} />}
                </button>
                <output className="tv-modal-note">Please leave out patient names and case details.</output>
              </>
            )}
          </div>
        </div>
      )}
      </div>
      <Footer />
    </>
  )
}
