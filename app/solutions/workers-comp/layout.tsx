import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: "Workers' Compensation Intake Software | Case Compass" },
  description:
    "Case Compass automates intake qualification, speed-to-lead outreach, and document generation for workers' comp firms. Sign more cases, work fewer hours.",
  keywords: [
    'workers compensation intake software',
    'workers comp intake automation',
    'work injury intake software',
    'workers comp lead qualification',
    'injured worker intake',
    'workers compensation law firm software',
    'workers comp claimant intake',
    'Spanish workers comp intake',
    'bilingual legal intake',
    'speed to lead workers comp',
    'plaintiff intake automation',
    'legal intake software',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io/solutions/workers-comp',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.casecompass.io/solutions/workers-comp',
    siteName: 'Case Compass',
    title: "Workers' Compensation Intake Software | Case Compass",
    description:
      "Automate intake qualification, speed-to-lead outreach, and document generation for workers' comp firms. Sign more cases, work fewer hours.",
    images: [
      {
        url: '/images/intake-scoring.png',
        width: 3416,
        height: 1884,
        alt: "Case Compass Workers' Comp Intake",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Workers' Compensation Intake Software | Case Compass",
    description: "Automate intake qualification and sign more workers' comp cases with Case Compass.",
    images: ['/images/intake-scoring.png'],
  },
}

const workersCompFaqSchema = faqSchemaFor(faqs)

const workersCompBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: 'https://www.casecompass.io/intakeos' },
    {
      '@type': 'ListItem',
      position: 3,
      name: "Workers' Compensation Intake Software",
      item: 'https://www.casecompass.io/solutions/workers-comp',
    },
  ],
}

const workersCompSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: "Case Compass Workers' Compensation Intake",
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: "Workers' Compensation Intake Software",
  operatingSystem: 'Web',
  url: 'https://www.casecompass.io/solutions/workers-comp',
  description:
    "IntakeOS for workers' compensation firms — AI qualification, speed-to-lead, bilingual intake, document generation, and referral tracking.",
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Contact for pricing',
  },
  featureList: [
    'Waypoint AI qualification for workers\' comp',
    'Instant speed-to-lead outreach',
    'Automated retainer and document generation',
    'Spanish and bilingual intake',
    'Referral source analytics',
  ],
  publisher: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
}

export default function WorkersCompLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workersCompFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workersCompBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workersCompSoftwareSchema) }} />
      {children}
    </>
  )
}
