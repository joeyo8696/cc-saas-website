import type { Metadata } from 'next'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/Footer'
import TorvanaModal from '@/components/home/TorvanaModal'
import HomePageContent from '@/components/home/HomePageContent'

export const metadata: Metadata = {
  title: { absolute: 'Case Compass | Legal Intake and Medical Referral Software' },
  description:
    'Meet IntakeOS, Torvana and Dwellex. Three purpose-built platforms for plaintiff law, specialty healthcare and landlord-tenant practices.',
  keywords: [
    'legal intake software',
    'IntakeOS',
    'Torvana',
    'Dwellex',
    'plaintiff law firm software',
    'specialty medical intake',
    'landlord tenant law software',
    'law firm intake automation',
    'medical practice intake software',
  ],
  alternates: {
    canonical: 'https://www.casecompass.io',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.casecompass.io',
    siteName: 'Case Compass',
    title: 'Case Compass | Legal Intake and Medical Referral Software',
    description:
      'Three purpose-built platforms: IntakeOS for plaintiff law, Torvana for specialty healthcare, and Dwellex for landlord-tenant practices.',
    images: [{ url: '/images/case-compass-share.png', width: 1200, height: 630, alt: 'Case Compass' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Case_Compass_',
    title: 'Case Compass | Legal Intake and Medical Referral Software',
    description: 'IntakeOS, Torvana, and Dwellex — three platforms powered by Case Compass.',
  },
}

export default function HomePage() {
  const products = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Case Compass platforms',
    itemListElement: ['IntakeOS', 'Torvana', 'Dwellex'].map((name, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      url: `https://www.casecompass.io/${name.toLowerCase()}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(products) }}
      />
      <div style={{ position: 'sticky', top: 0, zIndex: 200 }}>
        <AnnouncementBanner />
        <Nav />
      </div>
      <HomePageContent />
      <Footer />
      <TorvanaModal />
    </>
  )
}
