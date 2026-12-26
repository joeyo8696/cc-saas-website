import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import type { Metadata } from 'next'

const faqSchema = faqSchemaFor(faqs)

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: 'https://www.casecompass.io/intakeos' },
    { '@type': 'ListItem', position: 3, name: 'Agent Workforce', item: 'https://www.casecompass.io/solutions/agent-platform' },
  ],
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Case Compass Agent Workforce',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://www.casecompass.io/solutions/agent-platform',
  description: 'An integrated agent workforce platform for law firm intake teams — live transfer inbox, RingCentral browser softphone and RingOut, agent SOPs, speed-to-lead dashboards, outbound callback queues, call recording, and Whisper transcription for AI QA.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  featureList: [
    'Live transfer inbox with real-time queue management',
    'Browser softphone via RingCentral with Softphone RINGOUT status',
    'RingOut dial mode for desk and mobile phones',
    'Agent SOPs and compliance checklists assigned per intake form',
    'Speed-to-lead dashboard and SLA tracking',
    'Outbound callback queue with agent assignment',
    'Automatic call recording and Whisper transcription for AI QA',
    'Post-call summaries and SOP checklist completion',
    'Inbound call attribution to marketing sources',
    'Agent leaderboard and performance analytics',
  ],
  provider: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
}

export const metadata: Metadata = {
  title: { absolute: 'Agent Workforce for Law Firms | Case Compass' },
  description:
    'Case Compass Agent Workforce gives intake agents a live transfer inbox, RingCentral browser softphone or RingOut, Agent SOPs, speed-to-lead dashboards, outbound callback queues, call recording, and Whisper transcription for AI QA.',
  keywords: [
    'law firm agent workforce',
    'agent workforce platform legal intake',
    'legal intake live transfer software',
    'live transfer inbox law firm',
    'speed to lead dashboard legal',
    'agent SOP software law firm',
    'RingCentral law firm integration',
    'browser softphone legal intake',
    'RingOut softphone law firm',
    'OpenAI Whisper call transcription legal',
    'outbound callback queue legal',
    'law firm call center software',
    'legal intake agent tools',
    'intake agent performance dashboard',
    'legal SLA tracking software',
    'plaintiff law firm call management',
    'intake agent live transfer',
    'law firm telephony software',
    'WebRTC softphone law firm',
    'legal intake workforce management',
    'call recording law firm intake',
    'post call summary software legal',
    'intake agent leaderboard',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io/solutions/agent-platform',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.casecompass.io/solutions/agent-platform',
    siteName: 'Case Compass',
    title: 'Agent Workforce for Law Firms | Case Compass',
    description: 'Live transfer inbox, RingCentral softphone, Agent SOPs, speed-to-lead dashboards, and outbound queues — the agent workforce inside IntakeOS.',
    images: [{ url: '/images/case-compass-share.png', width: 1200, height: 630, alt: 'Case Compass Agent Workforce' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Workforce for Law Firms | Case Compass',
    description: 'Live transfer inbox, RingCentral softphone, Agent SOPs, and speed-to-lead dashboards — built for high-performance intake teams.',
  },
}

export default function AgentPlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      {children}
    </>
  )
}
