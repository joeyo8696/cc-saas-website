import { faqSchemaFor } from '@/lib/faq'
import type { Metadata } from 'next'
import { TORVANA_ENTITY, TORVANA_URL, torvanaFaqs } from '../torvanaContent'

const title = 'Personal Injury Referral Software for Medical Practices | Torvana'
const publisher = { '@id': 'https://www.casecompass.io/#organization' }
const softwareId = TORVANA_URL + '#software'

const torvanaFaqSchema = faqSchemaFor(torvanaFaqs)

const torvanaSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': softwareId,
  name: 'Torvana',
  alternateName: 'Torvana by Case Compass',
  applicationCategory: 'HealthApplication',
  applicationSubCategory: 'Specialty Practice Intake & PI Attorney Referral Workflow',
  operatingSystem: 'Web',
  url: TORVANA_URL,
  description: TORVANA_ENTITY,
  image: 'https://www.casecompass.io/images/torvana-share.png',
  featureList: [
    'Mobile patient intake with one-time-passcode login and e-signature',
    'Automated recall and follow-up reminders via SMS, email, and voice',
    'Referring attorney portal with real-time case and record status',
    'HIPAA authorization automation and medical record retrieval',
    'AI-generated medical chronology',
    'Medical lien and letter of protection (LOP) case visibility for referring counsel',
    'Funder portal with scoped logins, advances, and forgiveness dates',
    'Accounts receivable, settlement, and post-treatment reports with CSV export, scheduled email, and portal sharing',
    'Referral review with optional score-based acceptance',
    'Runs alongside existing PACS, RIS, or EHR systems',
  ],
  audience: {
    '@type': 'Audience',
    audienceType:
      'Specialty medical practices (imaging centers, surgery centers, orthopedics, pain management) with personal injury attorney referral relationships',
  },
  provider: publisher,
  publisher,
  about: [
    { '@type': 'Thing', name: 'Personal injury referral software for medical practices' },
    { '@type': 'Thing', name: 'PI attorney portal for specialty practices' },
    { '@type': 'Thing', name: 'Medical lien tracking software' },
    { '@type': 'Thing', name: 'Letter of protection (LOP) tracking' },
    { '@type': 'Thing', name: 'Medical record retrieval automation for attorney referrals' },
    { '@type': 'Thing', name: 'HIPAA-compliant intake for PI referral practices' },
  ],
}

const torvanaWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: title,
  url: TORVANA_URL,
  description: TORVANA_ENTITY,
  isPartOf: { '@id': 'https://www.casecompass.io/#website' },
  publisher,
  mainEntity: { '@id': softwareId },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: 'https://www.casecompass.io/images/Torvana-Illustrator-Master.svg',
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['.tv-hero h1', '.tv-entity'],
  },
}

const torvanaSpecialtyListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Specialties Torvana is built for',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Medical imaging centers & radiology groups',
      description:
        'Outpatient and diagnostic imaging — MRI, CT, PET, X-ray, ultrasound, and multi-modality centers handling PI attorney referrals.',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Orthopedic practices',
      description:
        'Ortho clinics that coordinate imaging, procedures, and lien cases with referring plaintiff firms.',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Ambulatory surgery centers',
      description:
        'ASCs whose PI referral volume needs intake, scheduling, and attorney-visible case status.',
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'Pain management & interventional pain',
      description:
        'Chronic and interventional pain practices tied to attorney-referred injury cases.',
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: 'Spine clinics',
      description:
        'Spine-focused specialty care connected to imaging workups and PI referral networks.',
    },
  ],
}

const torvanaBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Case Compass', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'Torvana', item: TORVANA_URL },
  ],
}

export const metadata: Metadata = {
  title: { absolute: title },
  description: TORVANA_ENTITY,
  alternates: {
    canonical: TORVANA_URL,
  },
  openGraph: {
    type: 'website',
    url: TORVANA_URL,
    siteName: 'Case Compass',
    title,
    description: TORVANA_ENTITY,
    images: [
      {
        url: '/images/torvana-share.png',
        width: 1200,
        height: 630,
        alt: 'Torvana — Powered by Case Compass',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/torvana-share.png'],
    title,
    description: TORVANA_ENTITY,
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

export default function TorvanaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(torvanaSoftwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(torvanaFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(torvanaWebPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(torvanaSpecialtyListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(torvanaBreadcrumbSchema) }} />
      {children}
    </>
  )
}
