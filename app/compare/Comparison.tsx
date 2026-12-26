import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowDown, MessagesSquare } from 'lucide-react'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/Footer'
import DemoButton from '@/components/DemoButton'
import { faqSchemaFor } from '@/lib/faq'
import type { leadDocket } from './guides'
import styles from './comparison.module.css'

type Guide = typeof leadDocket
const site = 'https://www.casecompass.io'
const urlFor = (guide: Guide) => site + '/compare/' + guide.slug

export function comparisonMetadata(guide: Guide): Metadata {
  const { title, description } = guide
  const url = urlFor(guide)
  const images = ['/images/intakeos-share.png']
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', title, description, url, images, siteName: 'Case Compass' },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export default function Comparison({ guide, other }: { guide: Guide; other: Guide }) {
  const { vendor, faqs } = guide
  const heading = 'IntakeOS vs. ' + vendor
  const crumbs = [['Case Compass', site], ['IntakeOS', site + '/intakeos'], [heading, urlFor(guide)]]
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: guide.title,
      url: urlFor(guide),
      description: guide.description,
      publisher: { '@type': 'Organization', name: 'Case Compass', url: site },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, item], index) => ({
        '@type': 'ListItem', position: index + 1, name, item,
      })),
    },
    faqSchemaFor(faqs),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AnnouncementBanner />
      <Nav />
      <main className={styles.page} id="main">
        <div className={styles.wrap}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Case Compass</Link> / <Link href="/intakeos">IntakeOS</Link> / <span aria-current="page">{heading}</span>
          </nav>
          <section className={styles.hero}>
            <div>
              <p className={styles.label}>Legal intake for plaintiff firms</p>
              <h1>IntakeOS vs. <em>{vendor}</em></h1>
              <p className={styles.intro}>{guide.intro}</p>
              <div className={styles.actions}>
                <DemoButton>Book an IntakeOS demo <ArrowRight size={17} aria-hidden /></DemoButton>
                <a href="#workflows">Compare workflows <ArrowDown size={16} aria-hidden /></a>
              </div>
            </div>
            <aside className={styles.example} aria-label="Illustrative IntakeOS workflow">
              <div className={styles.label}><MessagesSquare size={19} aria-hidden /> {guide.focus} · Example</div>
              <blockquote>{guide.scenario}</blockquote>
              <ol>
                {guide.steps.map(([name, detail]) => (
                  <li key={name}><strong>{name}</strong>{detail}</li>
                ))}
              </ol>
            </aside>
          </section>
        </div>
        <section id="workflows" className={styles.workflows}>
          <div className={styles.wrap}>
            <p className={styles.label}>Side by side</p>
            <h2>{guide.question}</h2>
            <p className={styles.intro}>{guide.fit}</p>
            <table className={styles.matrix} aria-label={heading + ' intake workflows'}>
              <thead><tr><th scope="col">Workflow</th><th scope="col">IntakeOS</th><th scope="col">{vendor}</th></tr></thead>
              <tbody>
                {guide.rows.map(([label, ours, theirs]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td><span aria-hidden>IntakeOS</span>{ours}</td>
                    <td><span aria-hidden>{vendor}</span>{theirs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.sources}>
              Case Compass publishes IntakeOS. We reviewed {vendor}’s public documentation on <time dateTime="2026-12-25">December 25, 2026</time>.
              Features can vary by plan and setup. Check the details in your demo.
            </p>
            <ul className={styles.links}>
              {guide.sources.map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}
            </ul>
          </div>
        </section>
        {guide.slug === 'intakeos-vs-lawmatics' && (
          <section className={styles.agent}>
            <div className={styles.wrap}>
              <div>
                <p className={styles.label}>Inside Agent Workforce</p>
                <h2>What happens after the score?</h2>
                <p>
                  A lead asks to speak to someone before signing. The agent who takes the call
                  can read the transcript and follow a checklist tied to that intake form.
                  If the call has to wait, a supervisor can see who owns it and how long the prospect has waited.
                </p>
                <ul className={styles.links}>
                  <li><Link href="/solutions/agent-platform">Explore the agent workspace</Link></li>
                  <li><Link href="/solutions/esign">See retainer signing</Link></li>
                  <li><Link href="/solutions/referrals">See partner referrals</Link></li>
                </ul>
              </div>
              <Image
                src="/images/agent-platform-sop-editor.png"
                width={1024}
                height={603}
                sizes="(max-width: 850px) 90vw, 600px"
                alt="IntakeOS editor for assigning a live transfer script to specific intake forms"
              />
            </div>
          </section>
        )}
        <section className={styles.practice}>
          <div className={styles.wrap}>
            <div>
              <p className={styles.label}>Demo checklist</p>
              <h2>{guide.test}</h2>
              <p>Run the same fictional inquiry in both products. Check each step as the vendor demonstrates it. Your selections stay on this page until you reload.</p>
            </div>
            <div>
              {guide.prompts.map(prompt => (
                <fieldset key={prompt}>
                  <legend>{prompt}</legend>
                  <div className={styles.products}>
                    {['IntakeOS', vendor].map(product => (
                      <label key={product}><input type="checkbox" />{product}</label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>
        </section>
        <section className={styles.bottom}>
          <div className={styles.wrap}>
            <div>
              <p className={styles.label}>Choosing a fit</p>
              <h2>Which fits your firm?</h2>
              <p>{guide.decision}</p>
              <DemoButton>See IntakeOS in action <ArrowRight size={17} aria-hidden /></DemoButton>
            </div>
            <div>
              {faqs.map(({ q, a }) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
              <ul className={styles.links}>
                <li><Link href="/solutions/waypoint">Waypoint scoring</Link></li>
                <li><Link href="/solutions/agent-platform">Live transfers</Link></li>
                <li><Link href="/integrations">Integrations</Link></li>
                <li><Link href={'/compare/' + other.slug}>IntakeOS vs. {other.vendor}</Link></li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
