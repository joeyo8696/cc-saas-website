import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Legal Referral Management Software',
  description:
    'Referral Network in IntakeOS and Torvana: partner portals, outbound handoffs, co-counsel agreements, fee tracking and referring-attorney visibility — without spreadsheets.',
  keywords: [
    'legal referral network software',
    'attorney referral portal',
    'co-counsel agreement software',
    'referral fee tracking law firm',
    'legal referral partner management',
    'law firm referral software',
    'attorney referral tracking',
    'legal marketing referral software',
    'plaintiff firm referral network',
    'case referral management',
    'legal intake referral',
    'law firm lead referral',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io/solutions/referrals',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.casecompass.io/solutions/referrals',
    siteName: 'Case Compass',
    title: 'Legal Referral Network | Case Compass',
    description:
      'Referral Network for IntakeOS and Torvana — partner portals, co-counsel agreements, fee tracking and referring-attorney visibility.',
    images: [
      {
        url: '/images/referrals-outbound-dashboard.png',
        width: 3456,
        height: 1832,
        alt: 'Case Compass Referral Network',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Legal Referral Network | Case Compass',
    description:
      'Two-way referral management with partner portals, co-counsel agreements, e-signatures, and fee tracking for plaintiff law firms.',
    images: ['/images/referrals-outbound-dashboard.png'],
  },
}

const referralsFaqSchema = faqSchemaFor(faqs)

const referralsBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: 'https://www.casecompass.io/intakeos' },
    { '@type': 'ListItem', position: 3, name: 'Referral Network', item: 'https://www.casecompass.io/solutions/referrals' },
  ],
}

const referralsSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Case Compass Referral Network',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Legal Referral Network Software',
  operatingSystem: 'Web',
  url: 'https://www.casecompass.io/solutions/referrals',
  description:
    'Referral Network for IntakeOS and Torvana — partner portals, outbound handoffs, co-counsel agreements, fee tracking and referring-attorney visibility.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Contact for pricing',
  },
  featureList: [
    'Inbound partner attorney portals',
    'Outbound case referral workflow',
    'Auto-generated co-counsel fee agreements',
    'Type-to-sign for both firms',
    'Automatic referral fee tracking',
    'Partner performance reporting',
    'Waypoint-triggered auto-referrals',
  ],
  publisher: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
}

export default function ReferralsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(referralsFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(referralsBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(referralsSoftwareSchema) }} />
      {children}
    </>
  )
}
