import type { Metadata } from 'next'
import { faqSchemaFor } from '@/lib/faq'
import { DWELLEX_URL } from './dwellexContent'
import type { Audience } from './audiences'
import AudienceContent from './AudienceContent'

export function audienceMetadata({ title, description, slug, label, image }: Audience): Metadata {
  const url = DWELLEX_URL + '/' + slug
  return {
    title: { absolute: title },
    description,
    keywords: ['Dwellex', label, 'eviction case management', 'eviction tracking'],
    alternates: { canonical: url },
    openGraph: { title, description, type: 'website', siteName: 'Case Compass', url, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export default function AudiencePage({ guide, other }: { guide: Audience; other: Audience }) {
  const url = DWELLEX_URL + '/' + guide.slug
  const publisher = { '@id': 'https://www.casecompass.io/#organization' }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': url + '#webpage', url, name: guide.title,
        description: guide.description, publisher,
        audience: { '@type': 'BusinessAudience', audienceType: guide.label },
        isPartOf: { '@id': 'https://www.casecompass.io/#website' },
        about: {
          '@type': 'SoftwareApplication', '@id': DWELLEX_URL + '#software',
          name: 'Dwellex', url: DWELLEX_URL, publisher,
          applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
        },
        breadcrumb: { '@id': url + '#breadcrumbs' },
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
        itemListElement: [
          ['Case Compass', 'https://www.casecompass.io/'],
          ['Dwellex', DWELLEX_URL],
          [guide.label, url],
        ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
      faqSchemaFor(guide.faqs),
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <AudienceContent guide={guide} other={{ label: other.label, slug: other.slug }} />
    </>
  )
}
