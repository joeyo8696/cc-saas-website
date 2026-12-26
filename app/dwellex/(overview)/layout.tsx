import type { Metadata } from 'next'
import {
  DWELLEX_META_DESCRIPTION,
  DWELLEX_URL,
  dwellexBreadcrumbSchema,
  dwellexFaqSchema,
  dwellexSoftwareSchema,
} from '../dwellexContent'

const DWELLEX_PAGE_TITLE =
  'Eviction Software for Law Firms | Dwellex by Case Compass'

const dwellexWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: DWELLEX_PAGE_TITLE,
  url: DWELLEX_URL,
  description: DWELLEX_META_DESCRIPTION,
  '@id': DWELLEX_URL + '#webpage',
  isPartOf: { '@id': 'https://www.casecompass.io/#website' },
  publisher: { '@id': 'https://www.casecompass.io/#organization' },
  mainEntity: { '@id': DWELLEX_URL + '#software' },
  breadcrumb: { '@id': DWELLEX_URL + '#breadcrumbs' },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: 'https://www.casecompass.io/images/dwellex-dashboard.png',
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['.dw-hero h1', '.dw-intro p', '.dw-feature-copy', '.dw-faq details p'],
  },
}

export const metadata: Metadata = {
  keywords: ['Dwellex', 'eviction software for law firms', 'landlord-tenant case management', 'bulk eviction notices', 'eviction deadline tracking'],
  title: { absolute: DWELLEX_PAGE_TITLE },
  description: DWELLEX_META_DESCRIPTION,
  alternates: {
    canonical: DWELLEX_URL,
  },
  openGraph: {
    type: 'website',
    url: DWELLEX_URL,
    siteName: 'Case Compass',
    title: DWELLEX_PAGE_TITLE,
    description: DWELLEX_META_DESCRIPTION,
    images: [
      {
        url: '/images/dwellex-dashboard.png',
        width: 3456,
        height: 1846,
        alt: 'Dwellex eviction software for landlord-tenant law firms',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DWELLEX_PAGE_TITLE,
    description: DWELLEX_META_DESCRIPTION,
    images: ['/images/dwellex-dashboard.png'],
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

export default function DwellexLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dwellexFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dwellexSoftwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dwellexWebPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dwellexBreadcrumbSchema) }}
      />
      {children}
    </>
  )
}
