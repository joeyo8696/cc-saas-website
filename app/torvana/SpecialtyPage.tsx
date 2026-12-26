import type { Metadata } from 'next'
import { faqSchemaFor } from '@/lib/faq'
import { TORVANA_URL } from './torvanaContent'
import type { Specialty } from './specialties'
import SpecialtyContent from './SpecialtyContent'

const shareImage = 'https://www.casecompass.io/images/torvana-share.png'

export function specialtyMetadata({ title, description, slug }: Specialty): Metadata {
  const url = TORVANA_URL + '/' + slug
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: 'website', siteName: 'Case Compass',
      images: [{ url: shareImage, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  }
}

export default function SpecialtyPage({ guide, other }: { guide: Specialty; other: Specialty }) {
  const url = TORVANA_URL + '/' + guide.slug
  const publisher = { '@id': 'https://www.casecompass.io/#organization' }
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', url, name: guide.title, description: guide.description,
        isPartOf: { '@id': 'https://www.casecompass.io/#website' }, publisher,
        about: {
          '@type': 'SoftwareApplication', '@id': TORVANA_URL + '#software',
          name: 'Torvana', url: TORVANA_URL, provider: publisher,
          applicationCategory: 'HealthApplication', operatingSystem: 'Web',
        },
        breadcrumb: { '@id': url + '#breadcrumbs' },
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
        itemListElement: [
          ['Case Compass', 'https://www.casecompass.io/'],
          ['Torvana', TORVANA_URL],
          [guide.label, url],
        ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
      faqSchemaFor(guide.faqs),
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <SpecialtyContent guide={guide} other={{ slug: other.slug, audience: other.audience }} />
    </>
  )
}
