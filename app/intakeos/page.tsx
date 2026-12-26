import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import IntakeOSContent from './IntakeOSContent'
import type { Metadata } from 'next'

const INTAKEOS_URL = 'https://www.casecompass.io/intakeos'

const intakeosFaqSchema = faqSchemaFor(faqs)

const intakeosSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'IntakeOS',
  alternateName: ['Intake OS', 'Case Compass Intake'],
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Legal Intake Software',
  operatingSystem: 'Web',
  url: INTAKEOS_URL,
  description:
    'IntakeOS is plaintiff-firm intake software from Case Compass: conversational intake, Waypoint AI scoring, live transfer, e-signatures, referral tracking, and CRM sync.',
  featureList: [
    'Conversational intake across web, SMS, and voice',
    'Waypoint AI lead scoring with firm-defined criteria',
    'Live transfer and agent workforce inbox',
    'In-flow e-signature for retainers and authorizations',
    'Referral partner portal and fee tracking',
    'Mass tort / MDL portfolio dashboards',
    'Marketing attribution from ad click to signed retainer',
    'CRM sync with Litify, Filevine, LeadDocket, and Clio',
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Plaintiff law firms',
  },
  provider: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
  about: [
    { '@type': 'Thing', name: 'Legal intake software' },
    { '@type': 'Thing', name: 'AI lead scoring for law firms' },
    { '@type': 'Thing', name: 'Mass tort intake automation' },
  ],
}

const intakeosWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'IntakeOS — Turn first contact into forward motion',
  url: INTAKEOS_URL,
  description:
    'IntakeOS connects conversational intake, Waypoint AI scoring, live transfer and e-signatures for plaintiff law firms.',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
  about: { '@type': 'SoftwareApplication', name: 'IntakeOS' },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '.io-headline p', '.eyebrow'],
  },
}

const intakeosBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Case Compass', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: INTAKEOS_URL },
  ],
}

export const metadata: Metadata = {
  title: { absolute: 'IntakeOS — Legal Intake Software for Plaintiff Law Firms' },
  description:
    'IntakeOS helps plaintiff law firms qualify leads, score cases with Waypoint AI, sign retainers and sync intake data with their CRM.',
  keywords: [
    'legal intake software',
    'IntakeOS',
    'plaintiff law firm intake',
    'AI legal intake',
    'Waypoint AI scoring',
    'mass tort intake software',
    'law firm live transfer',
    'legal e-signature intake',
    'referral partner portal law firm',
    'SimplyConvert alternative',
  ],
  alternates: {
    canonical: INTAKEOS_URL,
  },
  openGraph: {
    type: 'website',
    title: 'IntakeOS — Turn first contact into forward motion.',
    description:
      'Conversational intake, Waypoint AI scoring, live transfer and e-signatures for plaintiff law firms.',
    url: INTAKEOS_URL,
    siteName: 'Case Compass',
    images: [{ url: '/images/intakeos-share.png', width: 1200, height: 630, alt: 'IntakeOS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IntakeOS — Legal Intake Software for Plaintiff Law Firms',
    description:
      'Conversational intake, Waypoint AI scoring, live transfer and e-signatures for plaintiff law firms.',
    images: ['/images/intakeos-share.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function IntakeOSPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(intakeosSoftwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(intakeosFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(intakeosWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(intakeosBreadcrumbSchema) }}
      />
      <IntakeOSContent />
    </>
  )
}
