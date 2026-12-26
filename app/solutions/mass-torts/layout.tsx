import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { absolute: 'Mass Tort Intake, Scoring & MDL Portfolio Management | Case Compass' },
  description:
    'Case Compass helps plaintiff firms capture, score, and manage mass tort leads at scale. Waypoint AI scores every intake automatically. MDL Portfolios organize your entire caseload by litigation.',
  keywords: [
    'mass tort intake software',
    'MDL portfolio management',
    'mass tort lead management',
    'Waypoint AI mass tort',
    'mass tort claimant intake',
    'Depo-Provera intake',
    'Roundup intake software',
    'mass tort law firm software',
    'class action intake',
    'mass tort marketing',
    'mass tort advertising intake',
    'Hair Relaxer MDL intake',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io/solutions/mass-torts',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.casecompass.io/solutions/mass-torts',
    siteName: 'Case Compass',
    title: 'Mass Tort Intake, Scoring & MDL Portfolio Management | Case Compass',
    description:
      'Score every mass tort intake with Waypoint AI. Group leads by MDL with portfolio dashboards.',
    images: [
      {
        url: '/images/mdl-portfolio-stats.png',
        width: 3448,
        height: 1836,
        alt: 'MDL Portfolio Management',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mass Tort Intake, Scoring & MDL Portfolio Management | Case Compass',
    description: 'Score every mass tort intake automatically with Waypoint AI. Manage your MDL caseload with portfolio dashboards.',
    images: ['/images/mdl-portfolio-stats.png'],
  },
}

const faqSchema = faqSchemaFor(faqs)

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: 'https://www.casecompass.io/intakeos' },
    { '@type': 'ListItem', position: 3, name: 'Mass Tort Intake Software', item: 'https://www.casecompass.io/solutions/mass-torts' },
  ],
}

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Case Compass Mass Tort Intake',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Mass Tort Intake Software',
  operatingSystem: 'Web',
  url: 'https://www.casecompass.io/solutions/mass-torts',
  description:
    'Mass tort intake, Waypoint AI scoring, and MDL Portfolio Management for plaintiff firms running active tort campaigns.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Contact for pricing',
  },
  featureList: [
    'Waypoint scoring per tort',
    'MDL Portfolio dashboards',
    'High-volume intake channels',
    'Referral partner portal',
    'Pre-built criteria for active torts',
  ],
  publisher: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
}

export default function MassTortsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      {children}
    </>
  )
}
