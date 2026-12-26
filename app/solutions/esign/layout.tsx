import { faqSchemaFor } from '@/lib/faq'
import { faqs } from './faqs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'E-Signatures for Legal Retainers',
  description:
    'Case Compass lets clients sign retainer agreements, authorization forms, and multi-document packages during the intake session — no redirect, no DocuSign handoff, no drop-off. E-signatures built for plaintiff law firms.',
  keywords: [
    'legal e-signature software',
    'law firm e-signature intake',
    'sign retainer online',
    'legal intake e-sign',
    'DocuSign alternative law firm',
    'in-flow retainer signing',
    'retainer agreement software',
    'plaintiff intake retainer',
    'legal intake signing',
    'online retainer signing',
    'e-signature legal intake',
    'law firm digital signature',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io/solutions/esign',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.casecompass.io/solutions/esign',
    siteName: 'Case Compass',
    title: 'E-Signatures in Legal Intake | Case Compass',
    description:
      'Close retainers without leaving the intake flow. In-session e-signatures, multi-doc support, SMS reminders, and signed document delivery — built for plaintiff law firms.',
    images: [
      {
        url: '/images/intake.png',
        width: 3452,
        height: 1826,
        alt: 'E-Signatures in Legal Intake',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Signatures in Legal Intake | Case Compass',
    description: 'Close retainers without leaving the intake flow. In-session signing built for plaintiff law firms.',
    images: ['/images/intake.png'],
  },
}

const esignFaqSchema = faqSchemaFor(faqs)

const esignBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.casecompass.io' },
    { '@type': 'ListItem', position: 2, name: 'IntakeOS', item: 'https://www.casecompass.io/intakeos' },
    { '@type': 'ListItem', position: 3, name: 'E-Signatures in Legal Intake', item: 'https://www.casecompass.io/solutions/esign' },
  ],
}

const esignSoftwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Case Compass eSign',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Legal E-Signature Software',
  operatingSystem: 'Web',
  url: 'https://www.casecompass.io/solutions/esign',
  description:
    'In-session e-signatures for plaintiff intake — retainers, authorizations, and multi-document packages without leaving the IntakeOS flow.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Contact for pricing',
  },
  featureList: [
    'In-flow retainer signing',
    'Multi-document packages',
    'SMS reminders for pending signatures',
    'Client portal download',
    'ESIGN Act and UETA compliant audit trail',
  ],
  publisher: {
    '@type': 'Organization',
    name: 'Case Compass',
    url: 'https://www.casecompass.io',
  },
}

export default function ESignLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(esignFaqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(esignBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(esignSoftwareSchema) }} />
      {children}
    </>
  )
}
