'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronRight, Building2 } from 'lucide-react'
import ExpandableBrowserFrame from '@/components/ui/ExpandableBrowserFrame'
import { trackEvent } from '@/lib/analytics'
import DwellexShell from './DwellexShell'
import type { Audience } from './audiences'

type Props = { guide: Audience; other: Pick<Audience, 'slug' | 'label'> }

export default function AudienceContent({ guide, other }: Props) {
  const [selected, setSelected] = useState(0)
  const task = guide.tasks[selected]
  return (
    <DwellexShell>
      {book => (
        <>
          <section className="dw-hero dw-audience">
            <div className="wrap">
              <nav aria-label="Breadcrumb" className="dw-crumb">
                <Link href="/">Case Compass</Link><ChevronRight size={14} aria-hidden />
                <Link href="/dwellex">Dwellex</Link><ChevronRight size={14} aria-hidden />
                <span aria-current="page">{guide.label}</span>
              </nav>
              <div className="dw-hero-grid">
                <div className="dw-intro">
                  <h1>{guide.heading} <em>{guide.label.toLowerCase()}</em></h1>
                  <p>{guide.lead}</p>
                  <button type="button" className="button" onClick={() => book('hero')}>
                    Book a Dwellex demo <ArrowUpRight size={18} aria-hidden />
                  </button>
                  <a className="text-link" href="#workflow">Explore the workflow ↓</a>
                </div>
                <section className="dw-example" aria-label="Example cases">
                  <div className="dw-example-caption">
                    <Building2 size={18} aria-hidden /> Cedar Court <span>Example</span>
                  </div>
                  <h2>{guide.example}</h2>
                  <p>Select a unit to see the next step.</p>
                  {guide.tasks.map(({ unit, status }, i) => (
                    <button key={unit} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
                      <strong>Unit {unit}</strong>
                      <span>{status}</span>
                      <ChevronRight size={17} aria-hidden />
                    </button>
                  ))}
                  <div className="dw-next" role="status">
                    <strong>Unit {task.unit} · Next step</strong>
                    <p>{task.action}</p>
                  </div>
                </section>
              </div>
            </div>
          </section>
          <section className="dw-workflow wrap" id="workflow">
            <div className="dw-section-head">
              <h2>{guide.workflow}</h2>
            </div>
            <ol className="dw-steps">
              {guide.steps.map(({ title, body }, i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="dw-workspace">
            <div className="wrap dw-feature">
              <div className="dw-feature-copy">
                <h2>{guide.feature}</h2>
                <p>{guide.detail}</p>
              </div>
              <ExpandableBrowserFrame url="app.casecompass.io/dwellex" src={guide.image} alt={guide.alt} />
            </div>
          </section>
          <section className="dw-faq">
            <div className="wrap dw-faq-grid">
              <div className="dw-faq-intro">
                <h2>Questions from <em>{guide.label.toLowerCase()}</em></h2>
                <div><Link href="/dwellex#pricing">Calculate monthly pricing</Link></div>
                <div><Link href={'/dwellex/' + other.slug}>Dwellex for {other.label.toLowerCase()} →</Link></div>
              </div>
              <div>
                {guide.faqs.map(({ q, a }) => (
                  <details key={q} onToggle={event => {
                    if (event.currentTarget.open) trackEvent('dwellex_faq_open', { question: q })
                  }}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <section className="dw-cta">
            <div className="wrap">
              <h2>See Dwellex <em>in action</em></h2>
              <div>
                <p>{guide.demo}</p>
                <button type="button" className="button" onClick={() => book('footer_cta')}>
                  Book a Dwellex demo <ArrowUpRight size={18} aria-hidden />
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </DwellexShell>
  )
}
