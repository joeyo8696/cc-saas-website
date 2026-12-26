import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Waypoint — AI Lead Scoring for Legal Intake',
  description:
    "Waypoint scores every legal intake submission against your firm's custom criteria before your team opens the file. AI-powered lead scoring built for high-volume plaintiff law firms.",
  keywords: [
    'AI lead scoring law firm',
    'legal lead scoring software',
    'Waypoint AI scoring',
    'plaintiff intake scoring',
    'AI case evaluation software',
    'law firm lead qualification',
    'automated lead scoring legal',
    'intake lead scoring',
    'BYOK AI legal intake',
    'legal AI intake scoring',
    'mass tort lead scoring',
    'personal injury lead scoring',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io/solutions/waypoint',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.casecompass.io/solutions/waypoint',
    siteName: 'Case Compass',
    title: 'Waypoint — AI Intake Scoring for Law Firms | Case Compass',
    description:
      "Waypoint scores every intake submission against your firm's custom criteria before your team opens the file.",
    images: [
      {
        url: '/images/waypoint-criteria-list.png',
        width: 3456,
        height: 1840,
        alt: 'Waypoint AI Intake Scoring',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Waypoint — AI Intake Scoring for Law Firms | Case Compass',
    description: 'Score every intake submission automatically before your team opens the file.',
    images: ['/images/waypoint-criteria-list.png'],
  },
}

const waypointFaqSchema = faqSchemaFor(faqs)

const waypointBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: 'https://www.casecompass.io/intakeos' },
    { '@type': 'ListItem', position: 3, name: 'Waypoint AI Lead Scoring', item: 'https://www.casecompass.io/solutions/waypoint' },
  ],
}

const waypointSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Waypoint AI Lead Scoring',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Legal Lead Scoring Software',
  operatingSystem: 'Web',
  url: 'https://www.casecompass.io/solutions/waypoint',
  description:
    'AI lead scoring for plaintiff law firms — custom criteria, multi-dimensional scores, and BYOK privacy before your team opens the file.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Contact for pricing',
  },
  featureList: [
    'Custom criteria per practice area',
    'Multi-dimensional intake scoring',
    'Instant scores before file open',
    'Bring Your Own Key (BYOK)',
    'Pre-built mass tort criteria sets',
  ],
  publisher: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
}

export default function WaypointLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(waypointFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(waypointBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(waypointSoftwareSchema) }} />
      {children}
    </>
  )
}
